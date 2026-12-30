#!/usr/bin/python3
def top_three_scores(raw_scores):
    """Parse string scores, sort descending, and return the top 3."""
    scores = [int(s) for s in raw_scores]

    # Fixed: use sorted() instead of in-place list.sort()
    sorted_scores = sorted(scores, reverse=True)

    return sorted_scores[:3]


input_scores = ["72", "95", "88", "61", "100", "84"]
print("Top 3:", top_three_scores(input_scores))
