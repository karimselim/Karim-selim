export interface AppsData {
  id: string;
  title: string;
  desktop: boolean;
  img: string;
  /** icon used in the phone home grid (iOS style); falls back to img */
  imgPhone?: string;
  show?: boolean;
  width?: number;
  height?: number;
  minWidth?: number;
  minHeight?: number;
  aspectRatio?: number;
  x?: number;
  y?: number;
  content?: JSX.Element;
  link?: string;
  /** shown only in the phone view's dock */
  phoneOnly?: boolean;
  laptopOnly?: boolean;
  /** phone home page (1 = first, 2 = second); default 1 */
  page?: number;
  /** live icon component used in the phone home grid instead of an image */
  iconComp?: () => JSX.Element;
}
