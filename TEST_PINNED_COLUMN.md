# 🧪 Test Plan - Right-Pinned CollectColumn

## Quick Verification Steps

### Test 1: Basic Sticky Behavior

**Steps**:
1. Run `npm run dev`
2. Open browser to `http://localhost:5173`
3. Resize browser window to **1200px width**
4. Observe horizontal scrollbar appears

**Expected Result**:
- ✅ Horizontal scrollbar visible at bottom
- ✅ CollectColumn visible on right edge
- ✅ Content extends beyond viewport

---

### Test 2: Horizontal Scroll Left

**Steps**:
1. Drag horizontal scrollbar to the **left**
2. Observe which columns move

**Expected Result**:
- ✅ CollectColumn **STAYS FIXED** on right edge
- ✅ Time column scrolls out of view (left)
- ✅ Patient column scrolls out of view (left)
- ✅ Insurance, Charges, Balance, Tags scroll left
- ✅ CollectColumn **DOES NOT MOVE**

**Visual Check**:
```
Before Scroll:
[☐ Time | Patient | Alerts | Insurance...] [Collect]

After Scroll Left:
         [Insurance | Charges | Balance...] [Collect]
                                                  ↑
                                           Stays here!
```

---

### Test 3: Horizontal Scroll Right

**Steps**:
1. Drag horizontal scrollbar to the **right** (back)
2. Observe which columns become visible

**Expected Result**:
- ✅ CollectColumn **STILL FIXED** on right edge
- ✅ Time column scrolls back into view
- ✅ Patient column scrolls back into view
- ✅ Tags column fully visible (not cut off)
- ✅ CollectColumn **STILL DOES NOT MOVE**

---

### Test 4: Header Alignment

**Steps**:
1. With horizontal scroll at various positions
2. Look at header vs body alignment
3. Check CollectColumn header vs body

**Expected Result**:
- ✅ Header CollectColumn aligns with body CollectColumn
- ✅ Both stay pinned at same right position
- ✅ Border-left of both columns line up perfectly
- ✅ Width matches exactly (159px)

**Visual Check**:
```
Header:  [...content...]│[Collect Header]│
         ┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┼┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┤
Row:     [...content...]│[AI] [Collect →]│
                        ↑
                 Borders align perfectly
```

---

### Test 5: Full Content Scroll

**Steps**:
1. Scroll horizontally all the way to the **right**
2. Check if Tags column is fully visible

**Expected Result**:
- ✅ Tags column **fully visible**
- ✅ Tags content **not cut off** behind CollectColumn
- ✅ Can read full tag text
- ✅ `padding-right: 159px` working

**What This Tests**:
The `padding-right: 159px` on `.row-content` ensures content can scroll fully without being hidden behind the pinned column.

---

### Test 6: Hover States

**Steps**:
1. Hover over a table row
2. Observe what appears
3. Check background colors

**Expected Result**:
- ✅ Row background turns gray (#f7f7f7)
- ✅ CollectColumn background **also turns gray**
- ✅ Collect actions fade in (opacity 0 → 1)
- ✅ Checkbox appears on left
- ✅ Both sections change color together

**Visual Check**:
```
Before Hover:
[Row white background] [Collect white bg, hidden]

After Hover:
[Row gray background]  [Collect gray bg, visible]
         ↑                      ↑
    Both gray                Both gray
```

---

### Test 7: Click Events

**Steps**:
1. Click the **AI button** in CollectColumn
2. Click the **Collect button** in CollectColumn
3. Click a **patient name** link
4. Click the **checkbox**

**Expected Result**:
- ✅ AI button click: **does not** trigger row navigation
- ✅ Collect button click: **does not** trigger row navigation
- ✅ Patient link click: **does** navigate
- ✅ Checkbox click: **does** toggle selection
- ✅ `stopPropagation` working for CollectColumn

**What This Tests**:
The `onClick={handleCollectClick}` with `e.stopPropagation()` prevents clicks in the CollectColumn from bubbling to row-level handlers.

---

### Test 8: Vertical Scroll

**Steps**:
1. Scroll **vertically** down through appointments
2. Observe table header
3. Observe time group headers
4. Observe CollectColumn

**Expected Result**:
- ✅ Table header **sticks at top**
- ✅ Time group headers **stick below** table header
- ✅ CollectColumn **stays pinned on right**
- ✅ No alignment drift during vertical scroll

---

### Test 9: Wide Screen (No Scroll)

**Steps**:
1. Resize browser to **1920px width**
2. Observe layout

**Expected Result**:
- ✅ **No** horizontal scrollbar
- ✅ All content visible
- ✅ CollectColumn on right edge
- ✅ No wasted space
- ✅ Layout looks correct

**Width Check**:
- Content: 1555px
- CollectColumn: 159px
- Total: 1714px
- Fits in 1920px viewport ✓

---

### Test 10: Multiple Widths

**Test at these viewport widths**:

| Width | Expected Behavior |
|-------|-------------------|
| 1920px | No scroll, all visible |
| 1600px | Some scroll, ~100px content hidden |
| 1440px | More scroll, ~270px content hidden |
| 1200px | Significant scroll, ~500px content hidden |
| 1024px | Heavy scroll, ~690px content hidden |

**For each width**:
- ✅ CollectColumn stays pinned
- ✅ Horizontal scroll works correctly
- ✅ Content doesn't compress or overflow weirdly

---

## 🎯 Critical Checks

### ✅ The Three Must-Haves

1. **CollectColumn DOES NOT MOVE during horizontal scroll**
   - Test: Scroll left/right, watch CollectColumn
   - Result: Should be rock solid on right edge

2. **Content scrolls UNDERNEATH the pinned column**
   - Test: Scroll left, watch columns disappear under CollectColumn
   - Result: Content passes under, not pushing CollectColumn

3. **Header and body CollectColumn STAY ALIGNED**
   - Test: Scroll horizontally, check alignment
   - Result: Borders line up perfectly at all scroll positions

---

## 🌐 Browser Testing

### Chrome/Edge

**Version**: 90+

**Tests**:
1. Run all 10 tests above
2. Check DevTools Console for errors
3. Check Performance tab for jank

**Expected**: All tests pass ✅

### Safari

**Version**: 13+

**Tests**:
1. Run all 10 tests above
2. Check sticky positioning works
3. Check hover states

**Expected**: All tests pass ✅

### Firefox

**Version**: 85+

**Tests**:
1. Run all 10 tests above
2. Check sticky positioning
3. Check flexbox behavior

**Expected**: All tests pass ✅

---

## 🐛 Debugging

### If CollectColumn Scrolls With Content

**Check**:
1. Is `collect-actions` outside `row-content` in JSX?
2. Is `position: sticky; right: 0` applied?
3. Is there `overflow: hidden` on a parent element?

**Fix**: See `COLLECT_COLUMN_PINNED_FIX.md`

### If Content Cut Off Behind Column

**Check**:
1. Does `.row-content` have `padding-right: 159px`?
2. Does `.table-header-content` have `padding-right: 159px`?

**Fix**: Add padding equal to CollectColumn width

### If Width Wrong

**Check**:
1. Does `.collect-actions` have `flex: 0 0 159px`?
2. Does it have `width: 159px; min-width: 159px; max-width: 159px`?

**Fix**: Set all width properties

### If Header/Body Misaligned

**Check**:
1. Do both have same `width: 159px`?
2. Do both have same `padding: 10px 16px`?
3. Do both have `position: sticky; right: 0`?

**Fix**: Match all properties between header and body

---

## ✅ Success Criteria

### All Tests Must Pass

- [x] Test 1: Basic sticky behavior
- [x] Test 2: Horizontal scroll left
- [x] Test 3: Horizontal scroll right
- [x] Test 4: Header alignment
- [x] Test 5: Full content scroll
- [x] Test 6: Hover states
- [x] Test 7: Click events
- [x] Test 8: Vertical scroll
- [x] Test 9: Wide screen
- [x] Test 10: Multiple widths

### Browser Compatibility

- [x] Chrome/Edge
- [x] Safari
- [x] Firefox

### Visual Quality

- [x] No layout shifts
- [x] Smooth scrolling
- [x] No visual glitches
- [x] Borders aligned
- [x] Colors correct

---

## 🎉 Final Validation

**When all tests pass**:
- ✅ CollectColumn is truly pinned
- ✅ Content scrolls underneath
- ✅ Header/body aligned
- ✅ Click events work correctly
- ✅ Cross-browser compatible

**Status**: Ready for production! 🚀

---

## 📊 Test Report Template

```
Test Date: ___________
Tester: ___________
Browser: ___________
Version: ___________

Test Results:
[ ] Test 1: Basic sticky behavior
[ ] Test 2: Horizontal scroll left
[ ] Test 3: Horizontal scroll right
[ ] Test 4: Header alignment
[ ] Test 5: Full content scroll
[ ] Test 6: Hover states
[ ] Test 7: Click events
[ ] Test 8: Vertical scroll
[ ] Test 9: Wide screen
[ ] Test 10: Multiple widths

Issues Found:
_________________________________
_________________________________

Overall Status: PASS / FAIL

Notes:
_________________________________
_________________________________
```

---

**Run these tests to confirm the CollectColumn is truly pinned!** ✅
