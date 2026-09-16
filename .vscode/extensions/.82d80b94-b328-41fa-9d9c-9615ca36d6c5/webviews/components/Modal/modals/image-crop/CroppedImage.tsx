import useDebounce from "@/hooks/useDebounce";
import useUpdateEffect from "@/hooks/useUpdateEffect";
import { useModalStore } from "@/lib/store/modalStore";
import Konva from "konva";
import { KonvaEventObject } from "konva/lib/Node";
import {
  ForwardedRef,
  MutableRefObject,
  forwardRef,
  useEffect,
  useRef,
  useState,
} from "react";
import { Image, Layer, Rect, Stage, Transformer } from "react-konva";

interface Props {
  image: HTMLImageElement;
}

const CroppedImage = (
  { image }: Props,
  canvasRef: ForwardedRef<HTMLCanvasElement | null>
) => {
  const [rect, setRect] = useState({});

  const enableAllAnchors = useModalStore((state) => {
    if (state.data?.type === "imageCropModal") {
      return Boolean(state.data.cropFeature?.enableAllAnchors);
    }
    if (state.data?.type === "bulkImageUpload") {
      return true; // Always enable all anchors for bulk upload
    }
    return false;
  });

  const trRef = useRef<Konva.Transformer | null>(null);
  const cropImageRef = useRef<Konva.Image | null>(null);
  const shapeRef = useRef<Konva.Rect | null>(null);
  const stageRef = useRef<Konva.Stage | null>(null);

  function dragBoundary(rect: Konva.Rect) {
    const [maxWidth, maxHeight] = [image.width, image.height];
    const width = rect.scaleX() * rect.width();
    const height = rect.scaleY() * rect.height();
    const [x, y] = [rect.x(), rect.y()];

    rect.scaleX(1);
    rect.scaleY(1);

    rect.width(width);
    rect.height(height);

    if (width >= maxWidth) {
      rect.width(maxWidth);
    }

    if (height >= maxHeight) {
      rect.height(maxHeight);
    }

    if (x + width >= maxWidth) {
      rect.x(maxWidth - width);
    } else if (x <= 0) {
      rect.x(0);
    }

    if (y + height >= maxHeight) {
      rect.y(maxHeight - height);
    } else if (y <= 0) {
      rect.y(0);
    }
  }

  function applyCrop(shape: Konva.Shape, img: Konva.Image) {
    const rect = shape.getClientRect();
    const ratioX = image.naturalWidth / image.width;
    const ratioY = image.naturalHeight / image.height;

    img.setAttrs({
      x: rect.x,
      y: rect.y,
      width: rect.width,
      height: rect.height,
    });

    img.crop({
      x: rect.x * ratioX,
      y: rect.y * ratioY,
      width: rect.width * ratioX,
      height: rect.height * ratioY,
    });

    img.scale({ x: 1, y: 1 });

    // re-render
    setRect({});
  }

  function onDragMove(evt: KonvaEventObject<DragEvent>) {
    const cropImage = cropImageRef.current as Konva.Image;
    const shape = shapeRef.current as Konva.Shape;
    dragBoundary(evt.currentTarget as Konva.Rect);
    applyCrop(shape, cropImage);
  }

  function onTransform(evt: KonvaEventObject<Event>) {
    const cropImage = cropImageRef.current as Konva.Image;
    const shape = shapeRef.current as Konva.Shape;
    dragBoundary(evt.currentTarget as Konva.Rect);
    applyCrop(shape, cropImage);
  }

  function multipliedRatioRect(image: HTMLImageElement) {
    const ratioX = image.naturalWidth / image.width;
    const ratioY = image.naturalHeight / image.height;
    const rect = (shapeRef.current as Konva.Shape).getClientRect();
    return {
      x: ratioX * rect.x,
      y: ratioY * rect.y,
      width: ratioX * rect.width,
      height: ratioY * rect.height,
    };
  }

  function drawCanvas(image: HTMLImageElement): HTMLCanvasElement {
    const { x, y, width, height } = multipliedRatioRect(image);
    const canvas = (canvasRef as MutableRefObject<HTMLCanvasElement>).current;
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d");
    ctx?.clearRect(0, 0, width, height);
    ctx?.clearRect(0, 0, canvas.width, canvas.height);
    ctx?.drawImage(image, x, y, width, height, 0, 0, width, height);
    return canvas;
  }

  useDebounce(() => drawCanvas(image), 150, [rect]);

  useUpdateEffect(() => {
    // Update image/crop sizes when image changes ( due to resizing window and etc. )
    if (!shapeRef.current) return;
    drawCanvas(image);
    applyCrop(shapeRef.current, cropImageRef.current as Konva.Image);
  }, [image]);

  useEffect(() => {
    if (!trRef.current || !shapeRef.current) return;

    applyCrop(shapeRef.current, cropImageRef.current as Konva.Image);
    trRef.current?.nodes([shapeRef.current]);
  }, []);

  return (
    <Stage ref={stageRef} height={image?.height} width={image?.width}>
      <Layer>
        {/* Base image on back */}
        <Image image={image} x={0} y={0} />
        <Rect
          x={0}
          y={0}
          width={image.width}
          height={image.height}
          fill="rgba(0,0,0,0.6)"
        />
        {/* Crop image on front */}
        <Image ref={cropImageRef} image={image} x={0} y={0} />
        {/* Crop rectangle */}
        <Rect
          ref={shapeRef}
          x={20}
          y={20}
          width={enableAllAnchors ? image.width / 2 : 100}
          height={enableAllAnchors ? image.width / 2 : 100}
          fill="transparent"
          onTransform={onTransform}
          onDragMove={onDragMove}
          draggable
        />
        <Transformer
          ref={trRef}
          keepRatio
          enabledAnchors={
            enableAllAnchors
              ? undefined
              : ["top-left", "top-right", "bottom-left", "bottom-right"]
          }
          flipEnabled={false}
          rotateEnabled={false}
          anchorCornerRadius={4}
          borderDash={[5, 3]}
          anchorSize={8}
          boundBoxFunc={(oldBox, newBox) => {
            const isInvalid =
              newBox.x < 0 ||
              newBox.x + newBox.width > image.width ||
              newBox.y < 0 ||
              newBox.y + newBox.height > image.height;

            if (isInvalid) return oldBox;

            return newBox;
          }}
        />
      </Layer>
    </Stage>
  );
};

export default forwardRef(CroppedImage);
