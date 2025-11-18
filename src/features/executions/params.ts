import { parseAsInteger, parseAsString } from "nuqs/server";
import { PAGINATION } from "@/config/constants";

export const executionsParams = {
  
  page: parseAsInteger
    .withDefault(PAGINATION.DEFULT_PAGE)
    .withOptions({ clearOnDefault: true }),

  pageSize: parseAsInteger
    .withDefault(PAGINATION.DEFULT_PAGE_SIZE) 
    .withOptions({ clearOnDefault: true }),

  
};
