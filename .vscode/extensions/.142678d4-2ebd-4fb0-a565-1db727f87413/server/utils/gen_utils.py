import platform

def detect_os():
    system = platform.system()
    if system == 'Windows':
        return 'windows'
    elif system == 'Darwin':
        return 'other'
    elif system == 'Linux':
        return 'other'
    else:
        return 'other'
