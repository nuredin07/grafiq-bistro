
export default function PlateArt({ item }) {
  return (
    <div
      className="flex h-full min-h-40 w-full items-center justify-center overflow-hidden rounded-xl"
      style={{
        background: `linear-gradient(135deg, ${item?.color || "#e8d9c5"}, #f5eee5)`,
      }}
    >
      <div className="flex h-32 w-32 items-center justify-center rounded-full border-8 border-white/80 bg-white/60 shadow-lg">
        <div
          className="h-20 w-20 rounded-full"
          style={{
            background: item?.color || "#b87945",
            boxShadow: "inset 0 0 15px rgba(0,0,0,0.15)",
          }}
        />
      </div>
    </div>
  );
}
