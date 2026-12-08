# Screens, navigation and data

## A screen

```tsx
<AppShell
  title="Application Desk"
  actions={
    <Button variant="text" size="sm">
      Sign out
    </Button>
  }
  nav={
    <NavList>
      <NavItem href="/" icon={<HouseIcon />}>
        Home
      </NavItem>
      <NavItem href="/applications" icon={<ApplicationIcon />} current>
        Applications
      </NavItem>
    </NavList>
  }
>
  <h1>Applications</h1>
</AppShell>
```

The header is a band in the key colour; put `variant="text"` buttons and ghost icon buttons in
`actions`. Under 768px the navigation moves into a drawer behind a "Menu" button. The first Tab stop is
a "Skip to main content" link. With a router, pass its link: `<NavItem as={Link} href="/">`.

## Messages

```tsx
<Banner tone="warning" title="Your session ends in 5 minutes" onClose={hide}>Save your work.</Banner>

// once, around the app
<ToastProvider><App /></ToastProvider>
// anywhere inside
const toast = useToast();
toast({ message: 'Saved.' });
```

- `Banner` stays until closed; set `announce` when it appears after something the person did.
- A toast is for a short result that needs no answer. It closes itself after 6 seconds. The time
  does not run while the person points at it or has the focus in it. It shows at
  the top of the screen, so it never covers a chat box or a form's buttons at the bottom;
  `<ToastProvider placement="bottom">` for a page whose bottom edge is free.
- `Badge` is a state label; the text says the state, the colour only helps to scan.
- `Term` puts the meaning of a word in a tooltip: `<Term description="Monday to Friday.">business days</Term>`.

## Finding the way: breadcrumbs, tabs, pages

```tsx
<Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Applications', href: '/applications' }, { label: 'A-1024' }]} />

<Tabs
  label="Application details"
  value={tab}
  onChange={setTab}
  items={[
    { id: 'details', label: 'Details', content: <SummaryList items={details} /> },
    { id: 'history', label: 'History', content: <History /> },
  ]}
/>

<Pagination page={page} pageCount={10} onPageChange={setPage} />
```

- `Breadcrumbs`: the pages above as links, the last item as the current page. `linkAs={Link}` takes
  the link of a router.
- `Tabs` are for views of the same thing, not for going to another page. Arrow keys move between
  them. Leave out `value` and the tabs keep the choice themselves.
  `position` puts the tabs above (default), below, left or right of the panel.
- A `DataTable` column with `sortable: true` has a button for a header. The table shows `sort`
  and calls `onSortChange`; it does not sort. Sort `rows` in the app or on the server.
- A `DataTable` column with `fit: true` is as narrow as its content (a date, a state, a button);
  the other columns share the rest.
- `Pagination` follows the DADS page navigation: previous, "3 / 10", next, and no row of page
  numbers. It keeps no state: `page` comes from the app (state, a store, the URL).
- Examples / Screens / Record page shows the three together.
- `StepNavigation` shows where the person is in a task with several steps (the DADS step
  navigation): `steps`, and `current` starting at 0. Steps before it are done, steps after it are
  ahead; `current={steps.length}` when all are done. `orientation="vertical"` for many steps or a
  narrow place. It shows the steps and does not move between them. A step can carry a `state`:
  `error` (it failed), `editing` (a finished step is being changed) or `skipped`.
- `CharacterCount` is "120 / 500" under a text box. Give it to the field:
  `<FormField count={<CharacterCount count={text.length} max={500} />}>`. The error starts at the
  left and the count stays at the right, on one line. It never cuts the text off; the form says no when it is
  too long. `Composer` has it built in: `maxLength={500}` shows the count and holds Send back.

## A list to search, filter and select from

```tsx
<FilterBar label="Filter applications" result={`${rows.length} of ${total} applications`} onClear={clearFilters}>
  <SearchBox label="Search applications" value={query} onValueChange={setQuery} />
  <FilterField label="State">
    <Select value={state} onChange={handleState}>...</Select>
  </FilterField>
</FilterBar>

<SelectionBar count={selected.length} onClear={clearSelection}>
  <Button variant="outline" size="sm">Download</Button>
  <Button variant="outline" size="sm">Delete</Button>
</SelectionBar>
<DataTable
  rows={rows}
  rowKey={(row) => row.id}
  selection={{ selected, onChange: setSelected, rowName: (row) => row.applicant }}
  ...
/>
```

- Nothing here finds or keeps anything. What was typed, the filters and the selected rows are
  props, so a store, the address bar or a server can hold them; the rows that match are worked
  out by the app or the server and given to the table.
- `SearchBox` is the DADS search box. With `onSearch` it has a Search button and asks on Enter
  and on the button; without it there is no button and the list follows the typing.
- `FilterBar` says what was found under the controls (`result`), and reads it out when it
  changes. "Clear filters" shows when `onClear` is given.
- `selection` puts a box before every row and one in the header for all the rows that show
  (a dash when only some are selected). Rows are selected by key, so a row stays selected on
  another page or while a filter hides it.
- Keep the `SelectionBar` above the table with nothing selected too: it says how to begin, and
  the table does not jump when the first row is selected. Its buttons only show with a selection.

## Cards

```tsx
<CardGrid>
  <Card
    title="Application guide"
    href="/guide"
    thumbnail={<img src="/guide.jpg" alt="" />}
    description="How to apply online, step by step."
    tags={['Guide', { label: 'Open', tone: 'info' }]}
  />
</CardGrid>
```

- A thumbnail, a title, a description and tags: four props, no children. The DADS card: a white
  box with a line and 16px corners, no shadow.
- The card is two golden rectangles (1.618 : 1) of the same size, one on the other: the picture,
  cropped to fill, and the words. It keeps that shape at any width.
- `<CardGrid orientation="horizontal">` lays the cards down: the picture beside the words, the
  width divided 38.2% to 61.8% (the golden section). As many go to a row as fit at 30em each. A
  card alone in its row stops at 47.5em (`proportion.column`) and does not stretch across the
  page.
- On a phone a lying card stays lying, with less space around the words, so four of them fit a
  screen where four standing ones take more than two. Only under 20em (320px, or text enlarged
  to twice its size) does it stand up.
- For a finger: the "+2" of the tags is touched over 44px, and the look of a card pointed at only
  shows where a pointer can rest on things, not after a tap.
- A lying card without a picture is a low row of one set height (11.25em), so these are all the
  same height too.
- A card with `href` answers the pointer as a whole: a dark line around it and a grey ground,
  darker while it is pressed. No shadow and no lift.
- `columns={1}` puts one card to a row, as wide as the grid: a list of results, with more room
  for the words. Left out, the grid fits as many cards to a row as it can.
- The cards of a row are the same height, whatever they say. The title shows up to two lines and
  the description up to three (two in a lying card); a longer text ends in an ellipsis and the
  whole of it shows when the pointer rests on it.
- The text sizes follow the width of the card: the title is 17px in a narrow card and 20px in a
  wide one, the description 14px to 16px. The cards of a grid are equally wide, so they all use
  the same sizes. This is CSS (`clamp` and `line-clamp`); no script measures the text.
- `tags` is a list of names, or of names with a `tone`. They keep to one line; those that do not
  fit are counted in a "+2" at the end, which names them in a `Tooltip` when it is
  pointed at, focused or tapped (screen readers hear them as its description).
- This is the one part that cuts text off, because a grid of cards has to stay even. Write the
  title and the description for the room there is; the page the card leads to has the rest.
- With `href` the title is a link and the whole card can be pressed. `linkAs={Link}` takes the link
  of a router. A card holds no buttons of its own.
- `headingLevel` sets the heading of the title (default `h3`).

## Accordion

```tsx
<Accordion>
  <AccordionItem title="Who can apply?" defaultOpen>
    ...
  </AccordionItem>
  <AccordionItem title="What documents do I need?">...</AccordionItem>
</Accordion>
```

- The DADS accordion, on the browser's own `<details>`: it works with the keyboard and "find in
  page" opens the item that holds the word.
- Several items can be open at once. Give them the same `name` and opening one closes the others.
- `open` and `onOpenChange` let the app keep which are open; left out, each item keeps it itself.
- The heading is an `h3` (`headingLevel`). For one line that hides a detail, use `Disclosure`.
