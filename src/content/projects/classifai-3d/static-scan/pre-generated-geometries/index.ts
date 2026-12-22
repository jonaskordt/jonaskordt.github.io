const GEOMETRY_COUNT = 20;

const geometryUrls = import.meta.glob<string>("./*.txt", {
  eager: true,
  import: "default",
  query: "?url&no-inline",
});

export const preGeneratedGeometries = Array.from(
  { length: GEOMETRY_COUNT },
  (_, index) => geometryUrls[`./${index}.txt`],
);
