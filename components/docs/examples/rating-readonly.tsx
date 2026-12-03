import { Rating } from "@/registry/fenix-ui/ui/rating";

const reviews = [
  { product: "Desk lamp", score: 4.7, count: 1284 },
  { product: "Headphones", score: 4.2, count: 860 },
  { product: "Backpack", score: 3.5, count: 212 },
];

export default function RatingReadOnly() {
  return (
    <ul className="flex w-full max-w-xs flex-col gap-3">
      {reviews.map((review) => (
        <li key={review.product} className="flex items-center justify-between gap-4 text-body-sm">
          <span className="font-medium">{review.product}</span>
          <span className="flex items-center gap-2">
            <Rating value={review.score} readOnly allowHalf size="sm" label={`${review.product} average`} />
            <span className="text-caption tabular-nums text-muted-foreground">{review.count.toLocaleString("en-US")}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}
