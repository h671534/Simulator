import { useDashboardPageContext } from "@/context/DashboardPageContext";
import { advertisementsStorage } from "@/lib/storage";
import { AnimatePresence } from "framer-motion";
import { useMemo, useState } from "react";
import { defaultAdvertisements } from "./defaultAdvertisements";
import Claude3 from "./items/Claude3";
import GPT4 from "./items/GPT4";
import { AdsName, AdvertisementType } from "./types";

function Advertisements() {
  const [advertisements, setAdvertisements] = useState<
    null | AdvertisementType[]
  >(() => {
    // merge data with default advertisements, new values will be added as a default values
    const data = merge(advertisementsStorage.get(), defaultAdvertisements);

    // Remove disabledAt from advertisements which has been disabled for more than 6 hours
    const hour = 1000 * 60 * 60;
    const currentDate = new Date().getTime();
    const enabledAds = data
      .filter(
        (advertisements) =>
          advertisements.disabledAt === null ||
          (advertisements.disabledAt &&
            currentDate - advertisements.disabledAt > hour * 6)
      )
      .map((ads) => {
        ads.disabledAt = null;
        return ads;
      });

    // Merge enabled advertisements with others and update local storage
    const merged = merge(enabledAds, data);
    advertisementsStorage.set(merged);

    return enabledAds;
  });

  const [disable, setDisable] = useState(false);

  async function onDisable(name: AdsName) {
    setDisable(true);
    const allAds = advertisementsStorage.get();
    advertisementsStorage.set(
      allAds.map((ads) =>
        ads.name === name
          ? {
              ...ads,
              disabledAt: new Date().getTime(),
            }
          : ads
      )
    );
  }

  const { dashboardPage } = useDashboardPageContext();

  const isVisible = !dashboardPage.payload?.chatId;

  function merge<T extends AdvertisementType[]>(source: T, defaultValue: T) {
    const groupedByName = source.reduce<any>((acc, item) => {
      return { ...acc, [item.name]: item };
    }, {});

    const merged = defaultValue.map((ads) =>
      ads.name in groupedByName ? groupedByName[ads.name] : ads
    );

    return merged as AdvertisementType[];
  }

  const randomIndex = useMemo(() => {
    if (advertisements == null) return 0;
    return Math.floor(Math.random() * advertisements.length);
  }, [advertisements]);

  if (advertisements == null || advertisements.length === 0) return null;
  if (!isVisible) return null;

  const ads = advertisements[randomIndex];

  return (
    <AnimatePresence>
      {disable ? null : (
        <div className="absolute top-5 left-5 right-5 md:right-auto md:left-1/2 md:-translate-x-1/2 z-[500]">
          {ads.name === "gpt-4" ? (
            <GPT4 onDisable={() => onDisable(ads.name)} />
          ) : ads.name === "claude-3" ? (
            <Claude3 onDisable={() => onDisable(ads.name)} />
          ) : null}
        </div>
      )}
    </AnimatePresence>
  );
}

export default Advertisements;
