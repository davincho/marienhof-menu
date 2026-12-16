export const marienRenderer = ([name, price]: string[]) => (
  <>
    <div>{name}</div>
    {price && <div className="ml-2 flex-none text-right">€ {price}</div>}
  </>
);
