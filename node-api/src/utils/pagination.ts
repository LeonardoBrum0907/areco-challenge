import { PaginationMeta, PaginationQuery } from "../types/common.types";

export function parsePagination(input: { page?: unknown; limit?: unknown }): PaginationQuery {
   return { page: 1, limit: 10 };
}

export function buildPaginationMeta(params: {
   total: number;
   page: number;
   limit: number;
}): PaginationMeta {
   const { total, page, limit } = params;
   const totalPages = Math.max(1, Math.ceil(total / limit));
   return { total, page, limit, totalPages };
}