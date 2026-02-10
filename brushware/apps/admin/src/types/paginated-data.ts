export interface IPaginatedData<T> {
    page: number;
    prevPage: number | undefined;
    nextPage: number | undefined;
    hasNextPage: boolean;
    hasPrevPage: boolean;
    totalData: number;
    totalPage: number;
    data: T[];
}