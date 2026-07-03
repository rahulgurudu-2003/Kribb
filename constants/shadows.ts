import { Platform } from "react-native";

export const shadows = {
  none: {
    shadowColor: "transparent",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0,
    shadowRadius: 0,
    elevation: 0,
  },
  sm: {
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.02,
    shadowRadius: 4,
    elevation: 1,
  },
  md: {
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.04,
    shadowRadius: 12,
    elevation: 3,
  },
  lg: {
    shadowColor: "#0F2942",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.06,
    shadowRadius: 20,
    elevation: 6,
  },
  xl: {
    shadowColor: "#0F2942",
    shadowOffset: { width: 0, height: 16 },
    shadowOpacity: 0.08,
    shadowRadius: 24,
    elevation: 8,
  },
  create: (color: string, opacity: number, offsetWidth: number, offsetHeight: number, radius: number, elevation: number) => ({
    shadowColor: color,
    shadowOffset: { width: offsetWidth, height: offsetHeight },
    shadowOpacity: opacity,
    shadowRadius: radius,
    elevation,
  })
};

export default shadows;
