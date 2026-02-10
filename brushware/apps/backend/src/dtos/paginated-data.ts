export class PaginatedData<T> {
  page: number;
  prevPage: number | undefined;
  nextPage: number | undefined;
  hasNextPage: boolean;
  hasPrevPage: boolean;
  totalData: number;
  totalPage: number;
  data: T[];

  constructor(
    data: T[],
    page: number,
    prevPage: number | undefined,
    nextPage: number | undefined,
    hasNextPage: boolean,
    hasPrevPage: boolean,
    totalData: number,
    totalPage: number
  ) {
    this.data = data;
    this.page = page;
    this.prevPage = prevPage;
    this.nextPage = nextPage;
    this.hasNextPage = hasNextPage;
    this.hasPrevPage = hasPrevPage;
    this.totalData = totalData;
    this.totalPage = totalPage;
  }
}
