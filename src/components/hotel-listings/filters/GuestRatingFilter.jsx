function GuestRatingFilter({ minGuestRating, setMinGuestRating }) {
  return (
    <div>
      <h3 className="font-semibold mb-3">Guest Rating</h3>
      <div className="space-y-2">
        {[4.5, 4.0, 3.5, 3.0].map(rating => (
          <label key={rating} className="flex items-center gap-2 cursor-pointer">
            <input
              type="radio"
              name="guestRating"
              checked={minGuestRating === rating}
              onChange={() => setMinGuestRating(rating)}
              className="rounded-full"
            />
            <span className="text-sm">{rating}+ and up</span>
          </label>
        ))}
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="radio"
            name="guestRating"
            checked={minGuestRating === 0}
            onChange={() => setMinGuestRating(0)}
            className="rounded-full"
          />
          <span className="text-sm">All ratings</span>
        </label>
      </div>
    </div>
  );
}

export default GuestRatingFilter;