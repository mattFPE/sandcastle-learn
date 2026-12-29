# Context

TODO.md:

!`cat TODO.md`

Current routes:

!`cat src/app.ts`

# Task

Plan the unchecked items in TODO.md. Do not change any file, and do not commit.

For each unchecked item, give:

- `name`: a short lowercase slug using only letters, digits and hyphens
- `item`: the TODO line exactly as written, without the checkbox
- `task`: the item expanded into a precise instruction an engineer can implement without asking questions

# Output

Print the plan as JSON inside <plan> tags:

<plan>
{"tasks": [{"name": "upper", "item": "Add GET /upper/:text ...", "task": "..."}]}
</plan>

Always print the <plan> tags. If no item is unchecked, print <plan>{"tasks": []}</plan>.