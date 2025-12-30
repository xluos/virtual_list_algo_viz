
export interface VirtualListState {
  scrollTop: number;
  containerHeight: number;
  itemHeight: number;
  totalItems: number;
  buffer: number;
  startIndex: number;
  endIndex: number;
  visibleCount: number;
  totalHeight: number;
  renderedNodeCount: number;
}
