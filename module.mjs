// @ts-check
import { appRoot } from "@prisma/composer";
import moontvService from "./service.mjs";

export default appRoot("szemeng76-lunatv", ({ provision }) => {
  provision(moontvService);
});
