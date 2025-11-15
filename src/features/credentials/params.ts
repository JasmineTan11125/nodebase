import { parseAsInteger, parseAsString } from "nuqs/server";
import { PAGINATION } from "@/config/constants";

export const CredentialssParams = {
  page: parseAsInteger
    .withDefault(PAGINATION.DEFULT_PAGE)
    .withOptions({ clearOnDefault: true }),

  pageSize: parseAsInteger
    .withDefault(PAGINATION.DEFULT_PAGE_SIZE) // ✅ Corrected here
    .withOptions({ clearOnDefault: true }),

  search: parseAsString
    .withDefault("")
    .withOptions({ clearOnDefault: true }),
};
