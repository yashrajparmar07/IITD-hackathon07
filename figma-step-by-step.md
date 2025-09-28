# Step-by-Step Figma Creation Guide - MindCare Mental Health App

## GETTING STARTED IN YOUR FIGMA FILE

### Step 1: Setup Your Canvas
1. Open your Figma file: https://www.figma.com/design/vXvE6YBU6NFOGzjjBjcVPR/Untitled
2. Click on the canvas (blank area)
3. Press 'F' to create a frame
4. In the right panel, set frame size to **Desktop**: 1440 x 900px
5. Name this frame: "01_HomePage_Desktop"

---

## PAGE 1: LANDING PAGE CREATION

### Step 2: Create Header Component

**Header Background:**
1. Press 'R' to create rectangle
2. Set size: Width: 1440px, Height: 80px
3. Position: X: 0, Y: 0
4. Fill color: #FFFFFF
5. Add subtle drop shadow: Y: 2px, Blur: 4px, Color: rgba(0,0,0,0.1)

**Logo Text:**
1. Press 'T' for text tool
2. Type: "MindCare"
3. Font: Inter, Size: 24px, Weight: Bold
4. Color: #2C3E50
5. Position: X: 60px, Y: 28px (vertically centered in header)

**Navigation Menu:**
1. Press 'T' for text
2. Type: "Home    About    Resources    Contact"
3. Font: Inter, Size: 16px, Weight: Regular
4. Color: #2C3E50
5. Position: X: 620px (center of screen), Y: 32px

**Login Buttons:**
1. Press 'R' to create rectangle for "Login" button
2. Size: Width: 80px, Height: 36px
3. Fill: transparent, Border: 1px solid #4A90E2
4. Border radius: 6px
5. Position: X: 1260px, Y: 22px

6. Add text "Login" inside button:
   - Font: Inter, Size: 14px, Color: #4A90E2
   - Center align in button

7. Duplicate button (Ctrl+D) for "Sign Up"
8. Move Sign Up button: X: 1350px
9. Change Sign Up button fill to: #4A90E2
10. Change Sign Up text color to: #FFFFFF

### Step 3: Create Hero Section

**Hero Background:**
1. Press 'R' for rectangle
2. Size: Width: 1440px, Height: 500px
3. Position: X: 0, Y: 80px (below header)
4. Fill: Linear gradient from #F8F9FA to #E9ECEF

**Main Headline:**
1. Press 'T' for text
2. Type: "Your Mental Wellness Journey Starts Here"
3. Font: Inter, Size: 48px, Weight: Bold
4. Color: #2C3E50
5. Position: X: 270px, Y: 180px (centered horizontally)
6. Text align: Center
7. Max width: 900px

**Subtitle:**
1. Press 'T' for text
2. Type: "Get personalized support based on your current mental state"
3. Font: Inter, Size: 20px, Weight: Regular
4. Color: #6C757D
5. Position: X: 320px, Y: 250px
6. Text align: Center
7. Max width: 800px

**CTA Button:**
1. Press 'R' for rectangle
2. Size: Width: 220px, Height: 56px
3. Fill: #4A90E2
4. Border radius: 8px
5. Position: X: 610px, Y: 320px (centered)

6. Add button text:
   - Press 'T' and type: "Start Assessment"
   - Font: Inter, Size: 18px, Weight: Medium
   - Color: #FFFFFF
   - Center align in button

### Step 4: Create Features Grid

**Container Setup:**
1. Create invisible frame for grid container
2. Size: Width: 1200px, Height: 280px
3. Position: X: 120px, Y: 600px (centered, below hero)

**Feature Card 1:**
1. Press 'R' for rectangle
2. Size: Width: 280px, Height: 250px
3. Position: X: 0, Y: 0 (inside container)
4. Fill: #FFFFFF
5. Border: 1px solid #E9ECEF
6. Border radius: 12px
7. Drop shadow: Y: 4px, Blur: 8px, Color: rgba(0,0,0,0.08)

**Icon for Card 1:**
1. Press 'R' to create circle
2. Size: 48px x 48px
3. Fill: #E3F2FD (light blue)
4. Position: X: 32px, Y: 32px (inside card)
5. Add another smaller circle inside: 24px x 24px, Fill: #4A90E2

**Card 1 Title:**
1. Press 'T' for text
2. Type: "Quick Assessment"
3. Font: Inter, Size: 20px, Weight: Semi-bold
4. Color: #2C3E50
5. Position: X: 32px, Y: 100px

**Card 1 Description:**
1. Press 'T' for text
2. Type: "Professional PHQ-9 depression screening in under 5 minutes"
3. Font: Inter, Size: 14px, Weight: Regular
4. Color: #6C757D
5. Position: X: 32px, Y: 130px
6. Max width: 216px (with text wrapping)

**Duplicate Cards 2, 3, 4:**
1. Select all Card 1 elements (Shift+click)
2. Press Ctrl+G to group
3. Name group: "FeatureCard_Assessment"
4. Duplicate 3 times (Ctrl+D)
5. Position cards: X: 300px, 600px, 900px

**Update Card 2:**
- Icon: Different color (#E8F5E8, inner: #7ED321)
- Title: "Personalized Recommendations"
- Description: "AI-powered suggestions based on your assessment results"

**Update Card 3:**
- Icon: Different color (#FFF3E0, inner: #F5A623)  
- Title: "Community Support"
- Description: "Connect with local meetups, classes, and support groups"

**Update Card 4:**
- Icon: Different color (#FFEBEE, inner: #D0021B)
- Title: "Therapeutic Resources" 
- Description: "Access binaural beats, meditation, and crisis support"

---

## PAGE 2: ASSESSMENT PAGE

### Step 5: Create New Frame
1. Press 'F' to create new frame
2. Size: 1440 x 900px
3. Name: "02_AssessmentPage_Desktop"
4. Position: Next to first frame (X: 1500px)

### Step 6: Progress Bar
1. Press 'R' for rectangle (background)
2. Size: Width: 800px, Height: 8px
3. Position: X: 320px, Y: 100px (centered)
4. Fill: #E9ECEF
5. Border radius: 4px

2. Create progress fill:
   - Press 'R' for rectangle
   - Size: Width: 89px (11% of 800px for question 1/9), Height: 8px
   - Position: Same as background
   - Fill: #4A90E2
   - Border radius: 4px

**Progress Text:**
1. Press 'T' for text
2. Type: "Question 1 of 9"
3. Font: Inter, Size: 14px, Weight: Regular
4. Color: #6C757D
5. Position: X: 320px, Y: 75px

### Step 7: Question Card
1. Press 'R' for card background
2. Size: Width: 800px, Height: 400px
3. Position: X: 320px, Y: 150px
4. Fill: #FFFFFF
5. Border: 1px solid #E9ECEF
6. Border radius: 16px
7. Drop shadow: Y: 8px, Blur: 16px, Color: rgba(0,0,0,0.1)

**Question Header:**
1. Press 'T' for text
2. Type: "Over the last 2 weeks, how often have you been bothered by:"
3. Font: Inter, Size: 16px, Weight: Regular
4. Color: #6C757D
5. Position: X: 368px, Y: 190px (48px padding from card edge)

**Main Question:**
1. Press 'T' for text
2. Type: "Little interest or pleasure in doing things"
3. Font: Inter, Size: 24px, Weight: Medium
4. Color: #2C3E50
5. Position: X: 368px, Y: 220px
6. Max width: 704px

### Step 8: Radio Button Options

**Option 1:**
1. Press 'O' for ellipse
2. Size: 20px x 20px
3. Position: X: 368px, Y: 290px
4. Fill: transparent
5. Border: 2px solid #CED4DA

6. Add text label:
   - Press 'T' and type: "Not at all"
   - Font: Inter, Size: 16px, Weight: Regular
   - Color: #2C3E50
   - Position: X: 400px, Y: 292px

**Option 2:**
1. Duplicate Option 1 group
2. Move to Y: 330px
3. Change text to: "Several days"

**Option 3:**
1. Duplicate Option 1 group  
2. Move to Y: 370px
3. Change text to: "More than half the days"

**Option 4:**
1. Duplicate Option 1 group
2. Move to Y: 410px  
3. Change text to: "Nearly every day"

### Step 9: Navigation Buttons

**Previous Button:**
1. Press 'R' for rectangle
2. Size: Width: 120px, Height: 48px
3. Position: X: 368px, Y: 480px
4. Fill: #F8F9FA
5. Border: 1px solid #E9ECEF
6. Border radius: 8px

7. Add text "Previous":
   - Font: Inter, Size: 16px, Color: #6C757D
   - Center in button

**Next Button:**
1. Press 'R' for rectangle  
2. Size: Width: 120px, Height: 48px
3. Position: X: 952px, Y: 480px (right side)
4. Fill: #4A90E2
5. Border radius: 8px

6. Add text "Next":
   - Font: Inter, Size: 16px, Color: #FFFFFF
   - Center in button

---

## CONTINUE CREATING REMAINING PAGES

### Next Steps to Complete:
1. **Results Dashboard Page** - Follow same process with score display and recommendation cards
2. **Audio Therapy Page** - Create player interface with frequency selectors  
3. **Community Page** - Design activity listings with location filters
4. **Crisis Support Page** - Emergency contact cards and resources

### Quick Tips:
- **Copy elements:** Ctrl+C and Ctrl+V
- **Duplicate:** Ctrl+D  
- **Group elements:** Ctrl+G
- **Align tools:** Use right panel alignment options
- **Color picker:** Click fill/border colors to open picker
- **Text styles:** Create consistent text styles in right panel
- **Components:** Convert repeated elements to components (Ctrl+Alt+K)

### Color Palette Reference:
- Primary Blue: #4A90E2
- Success Green: #7ED321  
- Warning Orange: #F5A623
- Danger Red: #D0021B
- Background: #F8F9FA
- Surface: #FFFFFF
- Text Primary: #2C3E50
- Text Secondary: #6C757D
- Border: #E9ECEF

Would you like me to continue with detailed instructions for the remaining pages?