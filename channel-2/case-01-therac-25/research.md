# Case 01: Therac-25 (research)

Working question: **why did a machine that kept passing its checks burn its patients?**
Researched 24 Dec 2026 from search results. The full 1993 paper could not be opened in this session, so check anything marked CHECK against it before the script is approved.

## Main source
Nancy Leveson and Clark Turner, "An Investigation of the Therac-25 Accidents", IEEE Computer 26(7), pp. 18-41, July 1993. Free copy: https://escholarship.org/uc/item/5dr206s3

## Timeline
| Date | Place | What happened | Status |
|---|---|---|---|
| 3 Jun 1985 | Marietta, Georgia | 61-year-old woman overdosed during follow-up treatment after a breast tumour was removed | Confirmed; dose size CHECK |
| 26 Jul 1985 | Hamilton, Ontario | 40-year-old patient treated for cervical cancer is overdosed; dies 3 Nov 1985 | Confirmed. Death was **from the cancer**; the autopsy noted she would have needed a hip replacement because of the overdose |
| Dec 1985 | Yakima, Washington | First Yakima overdose, reported early 1986 | Confirmed; details CHECK |
| 21 Mar 1986 | Tyler, Texas | Ninth treatment, 180 rads planned; simulations later estimated 16,500-25,000 rads in under 1 second over about 1 cm. Screen: "Malfunction 54" | Confirmed; patient died five months later |
| 7 Apr 1986 | Tyler | Machine back in use after the maker's engineers could not reproduce the fault | Confirmed |
| 11 Apr 1986 | Tyler | Second patient, treated for skin cancer on the face, overdosed. Same error | Confirmed; died 1 May 1986, three weeks later |
| 17 Jan 1987 | Yakima | 65-year-old man overdosed; dies in April from complications | Confirmed |
| Feb 1987 | USA | FDA moves to have the machine declared defective | One secondary source; CHECK |

Totals to say on screen: **six known overdoses, at least three deaths linked to them** (two in Tyler, one in Yakima). Do not say "six deaths" or count Hamilton as an overdose death.

## The causes
1. **Tyler: a timing bug.** The operator typed X (X-ray), then quickly corrected it to E (electron). If the edit finished within about 8 seconds, while the magnets were being set, the machine missed the change.
2. **Yakima: a different bug.** A small counter overflowed to zero, and at that moment a safety check was skipped. One-byte size and "every 256th time": CHECK.
3. **Missing hardware protection.** The older Therac-20 had similar faulty software, but physical interlocks stopped it doing harm. The Therac-25 relied on software instead.
4. **Overconfidence.** The maker's engineers reportedly said an overdose was not possible.

The hospital physicist and the operator at Tyler are the heroes: they worked out how to trigger Malfunction 54 themselves. The key was typing speed.

## Conflicts between sources
- **What "Malfunction 54" meant:** "dose input 2 error" on the operator's sheet; the maker explained it as a dose too high or too low. Probably both. CHECK.
- **How many attempts it took to reproduce:** accounts differ. Don't give a number.
- **Effect on today's rules:** it is a classic teaching case, but no source found shows it directly caused the medical software standard IEC 62304. Don't claim it did.

## Already on YouTube
Kyle Hill ("History's Worst Software Error") and Fascinating Horror ("The Therac-25 Accidents") have both covered it, so a plain retelling is not original.

**Our angle:** tell it from Tyler outwards, as the physicist and operator hunt for the bug, and use 2D-to-3D to show the exact 8 seconds in which screen and machine disagree. Verdict: the bug was the trigger; trusting software with nothing behind it was the cause.

## Care rules
- Don't name patients or show injuries. Don't blame the operator.
- The thumbnail machine is a generic illustration, not an accurate Therac-25 model. The video's model needs reference photos.
