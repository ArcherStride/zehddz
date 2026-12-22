// free signals: https://194-242-56-10.sslip.io/m/gh
/** The companies typed after `COMP` ("TCS.NS VS INFY.NS", "TCS.NS, INFY.NS"). "VS" and commas are what people type between names. */
export const compCompanies = (args: string[]): string[] =>
  args.flatMap((a) => a.split(",")).map((a) => a.trim().toUpperCase()).filter((a) => a && a !== "VS");
