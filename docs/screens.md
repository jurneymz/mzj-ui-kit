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

- `Banner`: Stays until it is closed. Set `announce` when it appears after something the person
  did.
- Toast: For a short result that needs no answer. It closes itself after 6 seconds, and waits
  while the person points at it or has the focus in it.
- `placement`: Toasts show at the top of the screen, so they never cover a chat box or the
  buttons of a form. `<ToastProvider placement="bottom">` is for a page whose bottom edge is
  free.
- `Badge`: A state label. The text says the state; the colour only helps to scan.
- `Term`: Puts the meaning of a word in a tooltip:
  `<Term description="Monday to Friday.">business days</Term>`.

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

- `Breadcrumbs`: The pages above as links, the last item as the current page. `linkAs={Link}`
  takes the link of a router.
- `Tabs`: For views of the same thing, not for going to another page. Arrow keys move between
  them. Leave out `value` and the tabs keep the choice themselves. `position` puts them above
  (default), below, left or right of the panel.
- `sortable: true` on a `DataTable` column: The header becomes a button. The table shows `sort`
  and calls `onSortChange`. It does not sort: sort `rows` in the app or on the server.
- `fit: true` on a `DataTable` column: As narrow as its content (a date, a state, a button). The
  other columns share the rest.
- `Pagination`: Previous, "3 / 10", next. No row of page numbers. It keeps no state: `page`
  comes from the app.
- `StepNavigation`: Where the person is in a task with several steps. Give it `steps`, and
  `current` starting at 0; `current={steps.length}` when all are done. It shows the steps and
  does not move between them.
- `state` on a step: `error` (it failed), `editing` (a finished step is being changed) or
  `skipped`.
- `orientation="vertical"`: For many steps or a narrow place.
- `CharacterCount`: "120 / 500" under a text box:
  `<FormField count={<CharacterCount count={text.length} max={500} />}>`. It never cuts the text
  off; the form says no when it is too long. `Composer` has it built in with `maxLength`.
- Example: Screens / Record page shows breadcrumbs, tabs and pages together.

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

- State: Nothing here finds or keeps anything. What was typed, the filters and the selected
  rows are props, so a store, the address bar or a server can hold them.
- `SearchBox`: With `onSearch` it has a Search button, and asks on Enter and on the button.
  Without it there is no button and the list follows the typing.
- `FilterBar`: Says what was found under the controls (`result`), and reads it out when it
  changes. "Clear filters" shows when `onClear` is given.
- `selection`: Puts a box before every row, and one in the header for all the rows that show (a
  dash when only some are selected). Rows are selected by key, so a row stays selected on
  another page or while a filter hides it.
- `SelectionBar`: Keep it above the table with nothing selected too. It says how to begin, and
  the table does not jump when the first row is selected. Its buttons only show with a
  selection.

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

- Props: A thumbnail, a title, a description and tags. Four props, no children.
- Look: The DADS card. A white box with a line and 16px corners, no shadow.
- Shape: The picture is a golden rectangle (1.618 : 1), cropped to fill. The words under it get
  at least as much room.
- `orientation="horizontal"`: Lays the cards down, the picture beside the words, the width
  divided 38.2% to 61.8%. As many go to a row as fit at 30em each. A card alone in its row stops
  at 47.5em.
- On a phone: A lying card stays lying, with less space around the words. Only under 20em does
  it stand up.
- `columns={1}`: One card to a row, as wide as the grid. Left out, the grid fits as many as it
  can.
- Height: The cards of a row are the same height, whatever they say.
- Long text: The title shows up to two lines and the description up to three (two in a lying
  card). A longer text ends in an ellipsis, and the whole of it shows when the pointer rests on
  it. Write for the room there is; the page the card leads to has the rest.
- Text size: Follows the width of the card. The title is 17px in a narrow card and 20px in a
  wide one, the description 14px to 16px. This is CSS (`clamp` and `line-clamp`); no script
  measures the text.
- `tags`: Names, or names with a `tone`. They keep to one line. Those that do not fit are
  counted in a "+2" at the end, which names them in a `Tooltip`.
- `href`: The title becomes a link and the whole card can be pressed. The card then answers the
  pointer with a dark line around it and a grey ground. No shadow and no lift. `linkAs={Link}`
  takes the link of a router.
- Buttons: A card holds none of its own.
- Touch: The "+2" of the tags is touched over 44px. The look of a card pointed at only shows
  where a pointer can rest on things, not after a tap.
- `headingLevel`: The heading of the title. Default: `h3`.

## Accordion

```tsx
<Accordion>
  <AccordionItem title="Who can apply?" defaultOpen>
    ...
  </AccordionItem>
  <AccordionItem title="What documents do I need?">...</AccordionItem>
</Accordion>
```

- `<details>`: The accordion is built on the browser's own. It works with the keyboard, and
  "find in page" opens the item that holds the word.
- `name`: Several items can be open at once. Give them the same `name` and opening one closes
  the others.
- `open`, `onOpenChange`: Let the app keep which are open. Left out, each item keeps it itself.
- `headingLevel`: The heading is an `h3` by default.
- One line that hides a detail: Use `Disclosure` instead.

## Room between parts

The parts have no space around themselves, so that they fit anywhere. Two things set them apart:

- `Stack`: Puts what is inside one under the other with room between: `gap` 8, 16 (default), 24
  or 32. Use 16 for the fields of a form and 24 for the parts of a page.
- `DialogHeader`, `DialogContent`, `DialogActions`: The three bands of a `Dialog`. They carry its
  padding, so nothing in a dialog touches its edge or the close button.

```tsx
<Dialog open={open} onClose={close}>
  <DialogClose />
  <DialogHeader>
    <DialogTitle>Add a record</DialogTitle>
  </DialogHeader>
  <DialogContent>
    <FormField label="Name">
      <Input name="name" />
    </FormField>
  </DialogContent>
  <DialogActions>
    <Button variant="text" onClick={close}>
      Cancel
    </Button>
    <Button onClick={save}>Add</Button>
  </DialogActions>
</Dialog>
```
