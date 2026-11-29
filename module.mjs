// @ts-check
import { appRoot } from "@prisma/composer";
import moontvService from "./service.mjs";

export default appRoot("lunatv", ({ provision }) => {
  provision(moontvService);
});
