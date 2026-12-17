const originalFetch = window.fetch;

window.fetch = async function (...args) {
    const url = String(args[0]);

    if (url.includes("/api/v1/test/user/test")) {

        console.log("Intercepted:", url);

        const customResponse = {
  "statusCode": 0,
  "data": {
    "testId": "tst-19g71mnuns6s0",
    "defaultLanguage": "en",
    "description": null,
    "difficulty": null,
    "instructions": null,
    "isAnalysisDeletable": true,
    "isPremium": false,
    "keyValuePairs": {},
    "languages": [
      "en",
      "hi"
    ],
    "layout": "default",
    "liveAt": null,
    "maxAttempt": 3,
    "maxMarks": 300,
    "maxNegMarks": 75,
    "policy": "jee-main",
    "sections": [
      {
        "id": "e5ba30f5-1c55-43c5-97de-7e22f8d4d41b",
        "title": "MATHEMATICS : SECTION A",
        "description": null,
        "maxMarks": 80,
        "maxNegMarks": 20,
        "timeAllotted": 2880000,
        "totalQuestions": 20,
        "optional": [],
        "questions": [
          {
            "question_id": "mnsik81a",
            "chapter": "definite-integration",
            "chapterGroup": "calculus",
            "country": "in",
            "difficulty": "medium",
            "exam": "jee-main",
            "examGroup": "jee",
            "languages": [
              "en",
              "hi"
            ],
            "marks": 4,
            "negMarks": 1,
            "paperId": "jee-main-2026-online-6th-april-evening-shift",
            "paperTitle": "JEE Main 2026 (Online) 6th April Evening Shift",
            "permalink": "pthe-value-of-the-integral-int-11leftfracx3x-jee-main-mathematics-trigonometric-functions-and-equations-o1cqjoeri2wxosgn",
            "question": {
              "en": {
                "comprehension": null,
                "direction": null,
                "content": "<p>The value of the integral $\\int\\limits_{-1}^1\\left(\\frac{x^3+|x|+1}{x^2+2|x|+1}\\right) \\mathrm{d} x$ is equal to:</p>\n",
                "options": [
                  {
                    "identifier": "A",
                    "content": "<p>$3 \\log _{\\mathrm{e}} 2$</p>\n"
                  },
                  {
                    "identifier": "B",
                    "content": "<p>$2 \\log _{\\mathrm{e}} 2$</p>\n"
                  },
                  {
                    "identifier": "C",
                    "content": "<p>$5 \\log _{\\mathrm{e}} 3$</p>\n"
                  },
                  {
                    "identifier": "D",
                    "content": "<p>$ 3 \\log _{\\mathrm{e}} 3$</p>"
                  }
                ],
                "explanation": "<p>Since $x^2+2|x|+1 = (|x|+1)^2$, the integrand splits as</p>\n<p>$$\\dfrac{x^3+|x|+1}{(|x|+1)^2} = \\dfrac{x^3}{(|x|+1)^2}+\\dfrac{1}{|x|+1}$$</p>\n<p>The first term is odd, so its integral over $[-1,1]$ is $0$. The second term is even:</p>\n<p>$$I = 2\\int\\limits_0^1 \\dfrac{dx}{x+1} = 2\\left[\\log_e(x+1)\\right]_0^1 = 2\\log_e 2$$</p>\n<p>Hence, the correct option is (B).</p>"
              },
              "hi": {
                "direction": null,
                "comprehension": null,
                "content": "<p>समाकलन $\\int_{-1}^1\\left(\\frac{x^3+|x|+1}{x^2+2|x|+1}\\right) \\mathrm{d} x$ का मान बराबर है :</p>\n",
                "options": [
                  {
                    "identifier": "A",
                    "content": "<p>$3 \\log _{\\mathrm{e}} 2$</p>\n"
                  },
                  {
                    "identifier": "B",
                    "content": "<p>$2 \\log _{\\mathrm{e}} 2$</p>\n"
                  },
                  {
                    "identifier": "C",
                    "content": "<p>$5 \\log _{\\mathrm{e}} 3$</p>\n"
                  },
                  {
                    "identifier": "D",
                    "content": "<p>$3 \\log _{\\mathrm{e}} 3$</p>"
                  }
                ],
                "explanation": "<p>क्योंकि $x^2+2|x|+1 = (|x|+1)^2$ है, समाकल्य इस प्रकार विभाजित होता है</p>\n<p>$$\\dfrac{x^3+|x|+1}{(|x|+1)^2} = \\dfrac{x^3}{(|x|+1)^2}+\\dfrac{1}{|x|+1}$$</p>\n<p>पहला पद विषम फलन है, अतः $[-1,1]$ पर इसका समाकल $0$ है। दूसरा पद सम फलन है:</p>\n<p>$$I = 2\\int\\limits_0^1 \\dfrac{dx}{x+1} = 2\\left[\\log_e(x+1)\\right]_0^1 = 2\\log_e 2$$</p>\n<p>अतः, सही विकल्प (B) है।</p>"
              }
            },
            "section": [
              "chapter",
              "paper"
            ],
            "subject": "mathematics",
            "timeAllotted": 144000,
            "topic": "properties-of-definite-integration",
            "type": "mcq",
            "year": 2026,
            "isOutOfSyllabus": false,
            "isBonus": false,
            "tags": [],
            "yearKey": "jee-main-2026-online-6th-april-evening-shift",
            "bookmark": {
              "en": {
                "title": "JEE Main 2026 (Online) 6th April Evening Shift",
                "subTitle": "Definite Integration • Mathematics",
                "excerpt": "The value of the integral $\\int\\limits_{-1}^1\\left(\\frac{x^3+|x|+1}{x^2+2|x|+1}\\right) \\mathrm{d} x$ is equal to:\n"
              },
              "hi": {
                "title": "JEE Main 2026 (Online) 6th April Evening Shift",
                "subTitle": "Definite Integration • Mathematics",
                "excerpt": "समाकलन $\\int_{-1}^1\\left(\\frac{x^3+|x|+1}{x^2+2|x|+1}\\right) \\mathrm{d} x$ का मान बराबर है :\n"
              }
            },
            "questionId": "mnsik81a",
            "from": "pq"
          },
          {
            "question_id": "mnsik7zj",
            "chapter": "area-under-the-curves",
            "chapterGroup": "calculus",
            "country": "in",
            "difficulty": "easy",
            "exam": "jee-main",
            "examGroup": "jee",
            "languages": [
              "en",
              "hi"
            ],
            "marks": 4,
            "negMarks": 1,
            "paperId": "jee-main-2026-online-6th-april-evening-shift",
            "paperTitle": "JEE Main 2026 (Online) 6th April Evening Shift",
            "permalink": "pthe-area-of-the-region-leftx-y-x2-8-x-leq-y-le-jee-main-mathematics-trigonometric-functions-and-equations-wqx6jur7olggjc8v",
            "question": {
              "en": {
                "comprehension": null,
                "direction": null,
                "content": "<p>The area of the region $\\left\\{(x, y): x^2-8 x \\leq y \\leq-x\\right\\}$ is :</p>\n",
                "options": [
                  {
                    "identifier": "A",
                    "content": "<p>$\\frac{343}{6}$</p>\n"
                  },
                  {
                    "identifier": "B",
                    "content": "<p>$\\frac{637}{6}$</p>\n"
                  },
                  {
                    "identifier": "C",
                    "content": "<p>$ \\frac{437}{6}$</p>\n"
                  },
                  {
                    "identifier": "D",
                    "content": "<p>$\\frac{523}{6}$</p>"
                  }
                ],
                "explanation": "<p>For the region</p>\n<p>$$ \\{(x,y): x^2-8x \\le y \\le -x\\}, $$</p>\n<p>the lower curve is</p>\n<p>$$ y=x^2-8x $$</p>\n<p>and the upper curve is</p>\n<p>$$ y=-x. $$</p>\n<p>To find the area between the curves, we first find their points of intersection.</p>\n<p>Set</p>\n<p>$$ x^2-8x=-x $$</p>\n<p>$$ x^2-7x=0 $$</p>\n<p>$$ x(x-7)=0 $$</p>\n<p>So, the curves intersect at</p>\n<p>$$ x=0 \\quad \\text{and} \\quad x=7. $$</p>\n<p>Now, on the interval $[0,7]$, the line $y=-x$ lies above the parabola $y=x^2-8x$.</p>\n<p>Hence, the required area is</p>\n<p>$$ \\text{Area}=\\int_0^7 \\left[(-x)-(x^2-8x)\\right]dx. $$</p>\n<p>Simplify the integrand:</p>\n<p>$$ (-x)-(x^2-8x)=-x-x^2+8x=7x-x^2. $$</p>\n<p>Therefore,</p>\n<p>$$ \\text{Area}=\\int_0^7 (7x-x^2)\\,dx. $$</p>\n<p>Now integrate:</p>\n<p>$$ \\int (7x-x^2)\\,dx=\\frac{7x^2}{2}-\\frac{x^3}{3}. $$</p>\n<p>Applying the limits from $0$ to $7$:</p>\n<p>$$ \\text{Area}=\\left[\\frac{7x^2}{2}-\\frac{x^3}{3}\\right]_0^7 $$</p>\n<p>$$ =\\left(\\frac{7\\cdot 49}{2}-\\frac{343}{3}\\right)-0 $$</p>\n<p>$$ =\\frac{343}{2}-\\frac{343}{3} $$</p>\n<p>Taking LCM $6$:</p>\n<p>$$ =\\frac{1029-686}{6} =\\frac{343}{6}. $$</p>\n<p>Hence, the correct answer is</p>\n<p>$$ \\boxed{\\frac{343}{6}} $$</p>\n<p>So, the correct option is <strong>A</strong>.</p>"
              },
              "hi": {
                "direction": null,
                "comprehension": null,
                "content": "<p>क्षेत्र $\\left\\{(x, y): x^2-8 x \\leq y \\leq-x\\right\\}$ का क्षेत्रफल है :</p>\n",
                "options": [
                  {
                    "identifier": "A",
                    "content": "<p>$\\frac{343}{6}$</p>\n"
                  },
                  {
                    "identifier": "B",
                    "content": "<p>$\\frac{637}{6}$</p>\n"
                  },
                  {
                    "identifier": "C",
                    "content": "<p>$\\frac{437}{6}$</p>"
                  },
                  {
                    "identifier": "D",
                    "content": "<p>$\\frac{523}{6}$</p>"
                  }
                ],
                "explanation": "<p>क्षेत्र के लिए</p>\n<p>$$ \\{(x,y): x^2-8x \\le y \\le -x\\}, $$</p>\n<p>निचला वक्र है</p>\n<p>$$ y=x^2-8x $$</p>\n<p>और ऊपरी वक्र है</p>\n<p>$$ y=-x. $$</p>\n<p>वक्रों के बीच का क्षेत्रफल ज्ञात करने के लिए, हम सबसे पहले उनके प्रतिच्छेद बिंदु ज्ञात करते हैं।</p>\n<p>दोनों को बराबर करने पर,</p>\n<p>$$ x^2-8x=-x $$</p>\n<p>$$ x^2-7x=0 $$</p>\n<p>$$ x(x-7)=0 $$</p>\n<p>अतः, वक्र एक-दूसरे को निम्न बिंदुओं पर प्रतिच्छेद करते हैं</p>\n<p>$$ x=0 \\quad \\text{और} \\quad x=7. $$</p>\n<p>अब, अंतराल $[0,7]$ पर, रेखा $y=-x$ परवलय $y=x^2-8x$ के ऊपर स्थित है।</p>\n<p>अतः, अभीष्ट क्षेत्रफल है</p>\n<p>$$ \\text{क्षेत्रफल}=\\int_0^7 \\left[(-x)-(x^2-8x)\\right]dx. $$</p>\n<p>समाकल्य (integrand) को सरल करने पर:</p>\n<p>$$ (-x)-(x^2-8x)=-x-x^2+8x=7x-x^2. $$</p>\n<p>इसलिए,</p>\n<p>$$ \\text{क्षेत्रफल}=\\int_0^7 (7x-x^2)\\,dx. $$</p>\n<p>अब समाकलन करने पर:</p>\n<p>$$ \\int (7x-x^2)\\,dx=\\frac{7x^2}{2}-\\frac{x^3}{3}. $$</p>\n<p>$0$ से $7$ तक सीमाएँ लागू करने पर:</p>\n<p>$$ \\text{क्षेत्रफल}=\\left[\\frac{7x^2}{2}-\\frac{x^3}{3}\\right]_0^7 $$</p>\n<p>$$ =\\left(\\frac{7\\cdot 49}{2}-\\frac{343}{3}\\right)-0 $$</p>\n<p>$$ =\\frac{343}{2}-\\frac{343}{3} $$</p>\n<p>ल.स.प. (LCM) $6$ लेने पर:</p>\n<p>$$ =\\frac{1029-686}{6} =\\frac{343}{6}. $$</p>\n<p>अतः, सही उत्तर है</p>\n<p>$$ \\boxed{\\frac{343}{6}} $$</p>\n<p>इसलिए, सही विकल्प <strong>A</strong> है।</p>"
              }
            },
            "section": [
              "chapter",
              "paper"
            ],
            "subject": "mathematics",
            "timeAllotted": 144000,
            "topic": "area-bounded-between-the-curves",
            "type": "mcq",
            "year": 2026,
            "isOutOfSyllabus": false,
            "isBonus": false,
            "tags": [],
            "yearKey": "jee-main-2026-online-6th-april-evening-shift",
            "bookmark": {
              "en": {
                "title": "JEE Main 2026 (Online) 6th April Evening Shift",
                "subTitle": "Area Under The Curves • Mathematics",
                "excerpt": "The area of the region $\\left\\{(x, y): x^2-8 x \\leq y \\leq-x\\right\\}$ is :\n"
              },
              "hi": {
                "title": "JEE Main 2026 (Online) 6th April Evening Shift",
                "subTitle": "Area Under The Curves • Mathematics",
                "excerpt": "क्षेत्र $\\left\\{(x, y): x^2-8 x \\leq y \\leq-x\\right\\}$ का क्षेत्रफल है :\n"
              }
            },
            "questionId": "mnsik7zj",
            "from": "pq"
          },
          {
            "question_id": "mnsik7yl",
            "chapter": "differential-equations",
            "chapterGroup": "calculus",
            "country": "in",
            "difficulty": "medium",
            "exam": "jee-main",
            "examGroup": "jee",
            "languages": [
              "en",
              "hi"
            ],
            "marks": 4,
            "negMarks": 1,
            "paperId": "jee-main-2026-online-6th-april-evening-shift",
            "paperTitle": "JEE Main 2026 (Online) 6th April Evening Shift",
            "permalink": "plet-f-mathbfr-rightarrow-mathbfr-be-such-that--jee-main-mathematics-trigonometric-functions-and-equations-jtgqqpykdu8lijwg",
            "question": {
              "en": {
                "comprehension": null,
                "direction": null,
                "content": "<p>Let $f: \\mathbf{R} \\rightarrow \\mathbf{R}$ be such that $f(x y)=f(x) f(y)$, for all $x, y \\in \\mathbf{R}$ and $f(0) \\neq 0$. Let $g:[1, \\infty) \\rightarrow \\mathbf{R}$ be a differentiable function such that</p>\n<p>$$ x^2 g(x)=\\int_1^x\\left(\\mathrm{t}^2 f(\\mathrm{t})-\\operatorname{tg}(\\mathrm{t})\\right) d t $$</p>\n<p>Then $g(2)$ is equal to :</p>\n",
                "options": [
                  {
                    "identifier": "A",
                    "content": "<p>$\\frac{13}{8}$</p>\n"
                  },
                  {
                    "identifier": "B",
                    "content": "<p>$\\frac{11}{16}$</p>\n"
                  },
                  {
                    "identifier": "C",
                    "content": "<p>$\\frac{15}{32}$</p>\n"
                  },
                  {
                    "identifier": "D",
                    "content": "<p>$\\frac{17}{64}$</p>"
                  }
                ],
                "explanation": "<p>Putting $x=0$ in $f(xy)=f(x)f(y)$ gives $f(0)=f(0)f(y)$ for every $y$; since $f(0)\\neq 0$, $f(y)=1$ for all $y$.</p>\n<p>The given relation becomes</p>\n<p>$$x^2g(x)=\\int\\limits_1^x\\left(t^2-t\\,g(t)\\right)dt$$</p>\n<p>and $x=1$ gives $g(1)=0$.</p>\n<p>Differentiating with respect to $x$:</p>\n<p>$$x^2g'(x)+2xg(x)=x^2-xg(x)\\Rightarrow g'(x)+\\dfrac{3}{x}g(x)=1$$</p>\n<p>The integrating factor is $e^{\\int\\frac{3}{x}dx}=x^3$, so</p>\n<p>$$\\dfrac{d}{dx}\\left(x^3g(x)\\right)=x^3\\Rightarrow x^3g(x)=\\dfrac{x^4}{4}+C$$</p>\n<p>$g(1)=0$ gives $C=-\\dfrac{1}{4}$, so $g(x)=\\dfrac{x}{4}-\\dfrac{1}{4x^3}$.</p>\n<p>$$g(2)=\\dfrac{2}{4}-\\dfrac{1}{32}=\\dfrac{16-1}{32}=\\dfrac{15}{32}$$</p>\n<p>Hence, the correct option is (C).</p>"
              },
              "hi": {
                "direction": null,
                "comprehension": null,
                "content": "<p>माना $f: \\mathbf{R} \\rightarrow \\mathbf{R}$ इस प्रकार है कि सभी $x, y \\in \\mathbf{R}$ के लिए $f(x y)=f(x) f(y)$ है और $f(0) \\neq 0$ है। माना एक अवकलनीय फलन $\\mathrm{g}:[1, \\infty) \\rightarrow \\mathbf{R}$ इस प्रकार है कि $x^2 g(x)=\\int_1^x\\left(\\mathrm{t}^2 f(\\mathrm{t})-\\operatorname{tg}(\\mathrm{t})\\right) d t$ है। तो $\\mathrm{g}(2)$ बराबर है :</p>\n\n\n\n",
                "options": [
                  {
                    "identifier": "A",
                    "content": "<p>$\\frac{13}{8}$</p>"
                  },
                  {
                    "identifier": "B",
                    "content": "<p>$\\frac{11}{16}$</p>"
                  },
                  {
                    "identifier": "C",
                    "content": "<p>$\\frac{15}{32}$</p>"
                  },
                  {
                    "identifier": "D",
                    "content": "<p>$\\frac{17}{64}$</p>"
                  }
                ],
                "explanation": "<p>$x=0$ रखने पर, $f(xy)=f(x)f(y)$ से $f(0)=f(0)f(y)$ प्राप्त होता है (प्रत्येक $y$ के लिए); क्योंकि $f(0)\\neq 0$ है, इसलिए $f(y)=1$ है, सभी $y$ के लिए।</p>\n<p>दिया गया संबंध बन जाता है</p>\n<p>$$x^2g(x)=\\int\\limits_1^x\\left(t^2-t\\,g(t)\\right)dt$$</p>\n<p>और $x=1$ रखने पर $g(1)=0$ मिलता है।</p>\n<p>$x$ के सापेक्ष अवकलन करने पर:</p>\n<p>$$x^2g'(x)+2xg(x)=x^2-xg(x)\\Rightarrow g'(x)+\\dfrac{3}{x}g(x)=1$$</p>\n<p>समाकलन गुणक $e^{\\int\\frac{3}{x}dx}=x^3$ है, इसलिए</p>\n<p>$$\\dfrac{d}{dx}\\left(x^3g(x)\\right)=x^3\\Rightarrow x^3g(x)=\\dfrac{x^4}{4}+C$$</p>\n<p>$g(1)=0$ से $C=-\\dfrac{1}{4}$ मिलता है, अतः $g(x)=\\dfrac{x}{4}-\\dfrac{1}{4x^3}$।</p>\n<p>$$g(2)=\\dfrac{2}{4}-\\dfrac{1}{32}=\\dfrac{16-1}{32}=\\dfrac{15}{32}$$</p>\n<p>अतः, सही विकल्प (C) है।</p>"
              }
            },
            "section": [
              "chapter",
              "paper"
            ],
            "subject": "mathematics",
            "timeAllotted": 144000,
            "topic": "linear-differential-equations",
            "type": "mcq",
            "year": 2026,
            "isOutOfSyllabus": false,
            "isBonus": false,
            "tags": [],
            "yearKey": "jee-main-2026-online-6th-april-evening-shift",
            "bookmark": {
              "en": {
                "title": "JEE Main 2026 (Online) 6th April Evening Shift",
                "subTitle": "Differential Equations • Mathematics",
                "excerpt": "Let $f: \\mathbf{R} \\rightarrow \\mathbf{R}$ be such that $f(x y)=f(x) f(y)$, for all $x, y \\in \\mathbf{R}$ and $f(0) \\neq 0$. Let $g:[1, \\infty) \\rightarrow \\mathbf{R}$ be a differentiable function such that\n$$ x^2 g(x)=\\int_1^x\\left(\\mathrm..."
              },
              "hi": {
                "title": "JEE Main 2026 (Online) 6th April Evening Shift",
                "subTitle": "Differential Equations • Mathematics",
                "excerpt": "माना $f: \\mathbf{R} \\rightarrow \\mathbf{R}$ इस प्रकार है कि सभी $x, y \\in \\mathbf{R}$ के लिए $f(x y)=f(x) f(y)$ है और $f(0) \\neq 0$ है। माना एक अवकलनीय फलन $\\mathrm{g}:[1, \\infty) \\rightarrow \\mathbf{R}$ इस प्रकार है कि $x^2 g(x)=\\int_1^x\\l..."
              }
            },
            "questionId": "mnsik7yl",
            "from": "pq"
          },
          {
            "question_id": "mnsik7xd",
            "chapter": "definite-integration",
            "chapterGroup": "calculus",
            "country": "in",
            "difficulty": "medium",
            "exam": "jee-main",
            "examGroup": "jee",
            "languages": [
              "en",
              "hi"
            ],
            "marks": 4,
            "negMarks": 1,
            "paperId": "jee-main-2026-online-6th-april-evening-shift",
            "paperTitle": "JEE Main 2026 (Online) 6th April Evening Shift",
            "permalink": "plet-mathrmaleftbeginarrayccc1--3--1--2--jee-main-mathematics-trigonometric-functions-and-equations-9psg9a4ccnejmdar",
            "question": {
              "en": {
                "comprehension": null,
                "direction": null,
                "content": "<p>Let $\\mathrm{A}=\\left[\\begin{array}{ccc}1 & 3 & -1 \\\\ 2 & 1 & \\alpha \\\\ 0 & 1 & -1\\end{array}\\right]$ be a singular matrix. Let $f(x)=\\int_0^x\\left(\\mathrm{t}^2+2 \\mathrm{t}+3\\right) \\mathrm{dt}, x \\in[1, \\alpha]$. If M and m are respectively the maximum and the minimum values of $f$ in $[1, \\alpha]$, then $3(\\mathrm{M}-\\mathrm{m})$ is equal to :</p>\n",
                "options": [
                  {
                    "identifier": "A",
                    "content": "<p>64</p>\n"
                  },
                  {
                    "identifier": "B",
                    "content": "<p>68</p>\n"
                  },
                  {
                    "identifier": "C",
                    "content": "<p>72</p>\n"
                  },
                  {
                    "identifier": "D",
                    "content": "<p>76</p>"
                  }
                ],
                "explanation": "<p>Since $A$ is a singular matrix, its determinant must be zero.</p>\n<p>We have</p>\n<p>$$ A=\\begin{bmatrix} 1 & 3 & -1\\\\ 2 & 1 & \\alpha\\\\ 0 & 1 & -1 \\end{bmatrix} $$</p>\n<p>So,</p>\n<p>$$ |A|=0 $$</p>\n<p>Now let us calculate the determinant by expanding along the first row:</p>\n<p>$$ |A|=1\\begin{vmatrix}1 & \\alpha\\\\ 1 & -1\\end{vmatrix} -3\\begin{vmatrix}2 & \\alpha\\\\ 0 & -1\\end{vmatrix} +(-1)\\begin{vmatrix}2 & 1\\\\ 0 & 1\\end{vmatrix} $$</p>\n<p>$$ =1[(1)(-1)-(\\alpha)(1)]-3[(2)(-1)-(\\alpha)(0)]-1[(2)(1)-(1)(0)] $$</p>\n<p>$$ =(-1-\\alpha)-3(-2)-2 $$</p>\n<p>$$ =-1-\\alpha+6-2 $$</p>\n<p>$$ =3-\\alpha $$</p>\n<p>Since $|A|=0$,</p>\n<p>$$ 3-\\alpha=0 \\Rightarrow \\alpha=3 $$</p>\n<p>Now,</p>\n<p>$$ f(x)=\\int_0^x (t^2+2t+3)\\,dt $$</p>\n<p>Integrating,</p>\n<p>$$ f(x)=\\left[\\frac{t^3}{3}+t^2+3t\\right]_0^x =\\frac{x^3}{3}+x^2+3x $$</p>\n<p>We need maximum and minimum values of $f(x)$ in $[1,\\alpha]=[1,3]$.</p>\n<p>Now check whether $f(x)$ is increasing or decreasing.</p>\n<p>$$ f'(x)=x^2+2x+3 $$</p>\n<p>$$ f'(x)=x^2+2x+3=(x+1)^2+2>0 \\quad \\text{for all } x $$</p>\n<p>So $f(x)$ is strictly increasing on $[1,3]$.</p>\n<p>Hence,</p>\n<ul>\n<li><p>minimum value at $x=1$</p></li>\n<li><p>maximum value at $x=3$</p></li>\n</ul>\n<p>Now,</p>\n<p>$$ m=f(1)=\\frac{1}{3}+1+3=\\frac{13}{3} $$</p>\n<p>and</p>\n<p>$$ M=f(3)=\\frac{27}{3}+9+9=9+9+9=27 $$</p>\n<p>Therefore,</p>\n<p>$$ M-m=27-\\frac{13}{3} =\\frac{81-13}{3} =\\frac{68}{3} $$</p>\n<p>So,</p>\n<p>$$ 3(M-m)=3\\cdot \\frac{68}{3}=68 $$</p>\n<p>Hence the correct answer is:</p>\n<p>$$ \\boxed{68} $$</p>\n<p>So, the correct option is $\\boxed{\\text{Option B}}$.</p>"
              },
              "hi": {
                "direction": null,
                "comprehension": null,
                "content": "<p>माना $\\mathrm{A}=\\left[\\begin{array}{ccc}1 & 3 & -1 \\\\ 2 & 1 & \\alpha \\\\ 0 & 1 & -1\\end{array}\\right]$ एक अव्युत्क्रमणीय आव्यूह है। माना $f(x)=\\int_0^x\\left(\\mathrm{t}^2+2 \\mathrm{t}+3\\right) \\mathrm{dt}, x \\in[1, \\alpha]$ है। यदि $[1, \\alpha]$ में, $f$ के अधिकतम और निम्नतम मान क्रमश: M और m हैं, तो $3(\\mathrm{M}-\\mathrm{m})$ बराबर है :</p>",
                "options": [
                  {
                    "identifier": "A",
                    "content": "<p>64</p>\n"
                  },
                  {
                    "identifier": "B",
                    "content": "<p>68</p>\n"
                  },
                  {
                    "identifier": "C",
                    "content": "<p>72</p>\n"
                  },
                  {
                    "identifier": "D",
                    "content": "<p>76</p>"
                  }
                ],
                "explanation": "<p>चूँकि $A$ एक अव्युत्क्रमणीय आव्यूह (singular matrix) है, इसलिए इसका सारणिक शून्य होना चाहिए।</p>\n<p>हमारे पास है,</p>\n<p>$$ A=\\begin{bmatrix} 1 & 3 & -1\\\\ 2 & 1 & \\alpha\\\\ 0 & 1 & -1 \\end{bmatrix} $$</p>\n<p>इसलिए,</p>\n<p>$$ |A|=0 $$</p>\n<p>अब पहली पंक्ति के अनुदिश प्रसार करके सारणिक की गणना करते हैं:</p>\n<p>$$ |A|=1\\begin{vmatrix}1 & \\alpha\\\\ 1 & -1\\end{vmatrix} -3\\begin{vmatrix}2 & \\alpha\\\\ 0 & -1\\end{vmatrix} +(-1)\\begin{vmatrix}2 & 1\\\\ 0 & 1\\end{vmatrix} $$</p>\n<p>$$ =1[(1)(-1)-(\\alpha)(1)]-3[(2)(-1)-(\\alpha)(0)]-1[(2)(1)-(1)(0)] $$</p>\n<p>$$ =(-1-\\alpha)-3(-2)-2 $$</p>\n<p>$$ =-1-\\alpha+6-2 $$</p>\n<p>$$ =3-\\alpha $$</p>\n<p>चूँकि $|A|=0$,</p>\n<p>$$ 3-\\alpha=0 \\Rightarrow \\alpha=3 $$</p>\n<p>अब,</p>\n<p>$$ f(x)=\\int_0^x (t^2+2t+3)\\,dt $$</p>\n<p>समाकलन करने पर,</p>\n<p>$$ f(x)=\\left[\\frac{t^3}{3}+t^2+3t\\right]_0^x =\\frac{x^3}{3}+x^2+3x $$</p>\n<p>हमें $[1,\\alpha]=[1,3]$ में $f(x)$ के अधिकतम और न्यूनतम मानों की आवश्यकता है।</p>\n<p>अब जाँच करते हैं कि $f(x)$ वर्धमान है या ह्रासमान।</p>\n<p>$$ f'(x)=x^2+2x+3 $$</p>\n<p>$$ f'(x)=x^2+2x+3=(x+1)^2+2>0 \\quad \\text{सभी } x \\text{ के लिए} $$</p>\n<p>इसलिए $f(x)$, $[1,3]$ पर निरंतर वर्धमान है।</p>\n<p>अत:,</p>\n<ul>\n<li><p>$x=1$ पर न्यूनतम मान</p></li>\n<li><p>$x=3$ पर अधिकतम मान</p></li>\n</ul>\n<p>अब,</p>\n<p>$$ m=f(1)=\\frac{1}{3}+1+3=\\frac{13}{3} $$</p>\n<p>और</p>\n<p>$$ M=f(3)=\\frac{27}{3}+9+9=9+9+9=27 $$</p>\n<p>इसलिए,</p>\n<p>$$ M-m=27-\\frac{13}{3} =\\frac{81-13}{3} =\\frac{68}{3} $$</p>\n<p>अतः,</p>\n<p>$$ 3(M-m)=3\\cdot \\frac{68}{3}=68 $$</p>\n<p>अतः सही उत्तर है:</p>\n<p>$$ \\boxed{68} $$</p>\n<p>इसलिए, सही विकल्प $\\boxed{\\text{विकल्प B}}$ है।</p>"
              }
            },
            "section": [
              "chapter",
              "paper"
            ],
            "subject": "mathematics",
            "timeAllotted": 144000,
            "topic": "newton-lebnitz-rule-of-differentiation",
            "type": "mcq",
            "year": 2026,
            "isOutOfSyllabus": false,
            "isBonus": false,
            "tags": [],
            "yearKey": "jee-main-2026-online-6th-april-evening-shift",
            "bookmark": {
              "en": {
                "title": "JEE Main 2026 (Online) 6th April Evening Shift",
                "subTitle": "Definite Integration • Mathematics",
                "excerpt": "Let $\\mathrm{A}=\\left[\\begin{array}{ccc}1 & 3 & -1 \\\\ 2 & 1 & \\alpha \\\\ 0 & 1 & -1\\end{array}\\right]$ be a singular matrix. Let $f(x)=\\int_0^x\\left(\\mathrm{t}^2+2 \\mathrm{t}+3\\right) \\mathrm{dt}, x \\in[1, \\alpha]$. If M and m are respective..."
              },
              "hi": {
                "title": "JEE Main 2026 (Online) 6th April Evening Shift",
                "subTitle": "Definite Integration • Mathematics",
                "excerpt": "माना $\\mathrm{A}=\\left[\\begin{array}{ccc}1 & 3 & -1 \\\\ 2 & 1 & \\alpha \\\\ 0 & 1 & -1\\end{array}\\right]$ एक अव्युत्क्रमणीय आव्यूह है। माना $f(x)=\\int_0^x\\left(\\mathrm{t}^2+2 \\mathrm{t}+3\\right) \\mathrm{dt}, x \\in[1, \\alpha]$ है। यदि $[1, \\alp..."
              }
            },
            "questionId": "mnsik7xd",
            "from": "pq"
          },
          {
            "question_id": "mnsik7wf",
            "chapter": "quadratic-equation-and-inequalities",
            "chapterGroup": "algebra",
            "country": "in",
            "difficulty": "hard",
            "exam": "jee-main",
            "examGroup": "jee",
            "languages": [
              "en",
              "hi"
            ],
            "marks": 4,
            "negMarks": 1,
            "paperId": "jee-main-2026-online-6th-april-evening-shift",
            "paperTitle": "JEE Main 2026 (Online) 6th April Evening Shift",
            "permalink": "plet-mathop-lim-limitsx-to-2-fractan-x-2-jee-main-mathematics-trigonometric-functions-and-equations-cves2ysmmzmmmbmb",
            "question": {
              "en": {
                "comprehension": null,
                "direction": null,
                "content": "<p>Let $\\mathop {\\lim }\\limits_{x \\to 2} \\frac{(\\tan (x-2))\\left(\\mathrm{r} x^2+(\\mathrm{p}-2) x-2 \\mathrm{p}\\right)}{(x-2)^2}=5$ for some $\\mathrm{r}, \\mathrm{p} \\in \\boldsymbol{R}$. If the set of all possible values of q , such that the roots of the equation $\\mathrm{r} x^2-\\mathrm{p} x+\\mathrm{q}=0$ lie in $(0,2)$, be the interval $(\\alpha, \\beta]$, then $4(\\alpha+\\beta)$ equals :</p>\n\n",
                "options": [
                  {
                    "identifier": "A",
                    "content": "<p>11</p>\n"
                  },
                  {
                    "identifier": "B",
                    "content": "<p>13</p>\n"
                  },
                  {
                    "identifier": "C",
                    "content": "<p>17</p>\n"
                  },
                  {
                    "identifier": "D",
                    "content": "<p>21</p>"
                  }
                ],
                "explanation": "<p>We are given</p>\n<p>$$ \\lim_{x \\to 2} \\frac{\\tan(x-2)\\left(rx^2+(p-2)x-2p\\right)}{(x-2)^2}=5. $$</p>\n<p>We have to first find the relation between $r$ and $p$, and then determine all values of $q$ for which the roots of</p>\n<p>$$ rx^2-px+q=0 $$</p>\n<p>lie in $(0,2)$.</p>\n<p><strong>Step 1: Simplify the limit</strong></p>\n<p>Let</p>\n<p>$$ f(x)=rx^2+(p-2)x-2p. $$</p>\n<p>Then the given limit becomes</p>\n<p>$$ \\lim_{x\\to 2}\\frac{\\tan(x-2)\\,f(x)}{(x-2)^2}=5. $$</p>\n<p>Now, as $x\\to 2$,</p>\n<p>$$ \\tan(x-2)\\sim x-2. $$</p>\n<p>So the limit becomes</p>\n<p>$$ \\lim_{x\\to 2}\\frac{(x-2)f(x)}{(x-2)^2} = \\lim_{x\\to 2}\\frac{f(x)}{x-2}. $$</p>\n<p>For this limit to be finite, we must have</p>\n<p>$$ f(2)=0. $$</p>\n<p>Now,</p>\n<p>$$ f(2)=r(2)^2+(p-2)(2)-2p=4r+2p-4-2p=4r-4. $$</p>\n<p>So,</p>\n<p>$$ 4r-4=0 \\implies r=1. $$</p>\n<p>Then</p>\n<p>$$ f(x)=x^2+(p-2)x-2p. $$</p>\n<p>Since $f(2)=0$, factor $(x-2)$:</p>\n<p>$$ x^2+(p-2)x-2p=(x-2)(x+p). $$</p>\n<p>Hence the limit becomes</p>\n<p>$$ \\lim_{x\\to 2}\\frac{\\tan(x-2)(x-2)(x+p)}{(x-2)^2} = \\lim_{x\\to 2}\\frac{\\tan(x-2)}{x-2}(x+p). $$</p>\n<p>Using</p>\n<p>$$ \\lim_{t\\to 0}\\frac{\\tan t}{t}=1, $$</p>\n<p>we get</p>\n<p>$$ 1\\cdot (2+p)=5. $$</p>\n<p>So,</p>\n<p>$$ p+2=5 \\implies p=3. $$</p>\n<p>Thus,</p>\n<p>$$ r=1,\\qquad p=3. $$</p>\n<p><strong>Step 2: Form the quadratic equation</strong></p>\n<p>Now the equation becomes</p>\n<p>$$ x^2-3x+q=0. $$</p>\n<p>We want both roots to lie in $(0,2)$.</p>\n<p>Let the roots be $\\alpha_1,\\alpha_2$. Then</p>\n<p>$$ \\alpha_1+\\alpha_2=3,\\qquad \\alpha_1\\alpha_2=q. $$</p>\n<p>Since both roots lie in $(0,2)$, let us find the condition on $q$.</p>\n<p><strong>Step 3: Use condition for both roots in $(0,2)$</strong></p>\n<p>Let</p>\n<p>$$ f(x)=x^2-3x+q. $$</p>\n<p>Since coefficient of $x^2$ is positive, parabola opens upward.</p>\n<p>For both roots to lie in $(0,2)$, we need:</p>\n<p><strong>1. Real roots</strong></p>\n<p>So discriminant must be non-negative:</p>\n<p>$$ \\Delta=9-4q\\ge 0 \\implies q\\le \\frac94. $$</p>\n<p><strong>2. Both roots positive</strong></p>\n<p>Since product of roots is $q$,</p>\n<p>$$ q>0. $$</p>\n<p><strong>3. Both roots less than $2$</strong></p>\n<p>Now check value at $x=2$:</p>\n<p>$$ f(2)=4-6+q=q-2. $$</p>\n<p>If both roots are less than $2$, then for an upward parabola, point $x=2$ lies to the right of both roots, so we need</p>\n<p>$$ f(2)>0. $$</p>\n<p>Thus,</p>\n<p>$$ q-2>0 \\implies q>2. $$</p>\n<p>Now combine:</p>\n<p>$$ 2 < q\\le \\frac94. $$</p>\n<p>So the set of all possible values of $q$ is</p>\n<p>$$ (\\alpha,\\beta]=(2,\\tfrac94]. $$</p>\n<p>Hence,</p>\n<p>$$ \\alpha=2,\\qquad \\beta=\\frac94. $$</p>\n<p>Therefore,</p>\n<p>$$ 4(\\alpha+\\beta)=4\\left(2+\\frac94\\right) =4\\left(\\frac{17}{4}\\right)=17. $$</p>\n<p><strong>Final Answer</strong></p>\n<p>$$ \\boxed{17} $$</p>\n<p>So, the correct option is <strong>Option C</strong>.</p>"
              },
              "hi": {
                "direction": null,
                "comprehension": null,
                "content": "<p>माना किसी $\\mathrm{r}, \\mathrm{p} \\in \\mathbf{R}$ के लिये, $\\lim _{x \\rightarrow 2} \\frac{(\\tan (x-2))\\left(\\mathrm{r} x^2+(\\mathrm{p}-2) x-2 \\mathrm{p}\\right)}{(x-2)^2}=5$ है। यदि q के सभी संभव मानों, जिनके लिए समीकरण $\\mathrm{r} x^2-\\mathrm{p} x+\\mathrm{q}=0$ के मूल अंतराल $(0,2)$ में हैं, का समुच्चय अंतराल $(\\alpha, \\beta]$ है, तो $4(\\alpha+\\beta)$ बराबर है :</p>\n",
                "options": [
                  {
                    "identifier": "A",
                    "content": "<p>11</p>\n"
                  },
                  {
                    "identifier": "B",
                    "content": "<p>13</p>\n"
                  },
                  {
                    "identifier": "C",
                    "content": "<p>17</p>\n"
                  },
                  {
                    "identifier": "D",
                    "content": "<p>21</p>"
                  }
                ],
                "explanation": "<p>हमें दिया गया है</p>\n<p>$$ \\lim_{x \\to 2} \\frac{\\tan(x-2)\\left(rx^2+(p-2)x-2p\\right)}{(x-2)^2}=5. $$</p>\n<p>हमें सबसे पहले $r$ और $p$ के बीच संबंध ज्ञात करना है, और फिर $q$ के उन सभी मानों को निर्धारित करना है जिनके लिए</p>\n<p>$$ rx^2-px+q=0 $$</p>\n<p>के मूल $(0,2)$ में स्थित हों।</p>\n<p><strong>चरण 1: सीमा को सरल करें</strong></p>\n<p>माना</p>\n<p>$$ f(x)=rx^2+(p-2)x-2p. $$</p>\n<p>तब दी गई सीमा बन जाती है</p>\n<p>$$ \\lim_{x\\to 2}\\frac{\\tan(x-2)\\,f(x)}{(x-2)^2}=5. $$</p>\n<p>अब, जब $x\\to 2$, तो</p>\n<p>$$ \\tan(x-2)\\sim x-2. $$</p>\n<p>इसलिए सीमा बन जाती है</p>\n<p>$$ \\lim_{x\\to 2}\\frac{(x-2)f(x)}{(x-2)^2} = \\lim_{x\\to 2}\\frac{f(x)}{x-2}. $$</p>\n<p>इस सीमा के परिमित (finite) होने के लिए, हमारे पास होना चाहिए</p>\n<p>$$ f(2)=0. $$</p>\n<p>अब,</p>\n<p>$$ f(2)=r(2)^2+(p-2)(2)-2p=4r+2p-4-2p=4r-4. $$</p>\n<p>इसलिए,</p>\n<p>$$ 4r-4=0 \\implies r=1. $$</p>\n<p>तब</p>\n<p>$$ f(x)=x^2+(p-2)x-2p. $$</p>\n<p>चूंकि $f(2)=0$ है, अतः $(x-2)$ एक गुणनखंड होगा:</p>\n<p>$$ x^2+(p-2)x-2p=(x-2)(x+p). $$</p>\n<p>इसलिए सीमा बन जाती है</p>\n<p>$$ \\lim_{x\\to 2}\\frac{\\tan(x-2)(x-2)(x+p)}{(x-2)^2} = \\lim_{x\\to 2}\\frac{\\tan(x-2)}{x-2}(x+p). $$</p>\n<p>का उपयोग करते हुए</p>\n<p>$$ \\lim_{t\\to 0}\\frac{\\tan t}{t}=1, $$</p>\n<p>हमें प्राप्त होता है</p>\n<p>$$ 1\\cdot (2+p)=5. $$</p>\n<p>इसलिए,</p>\n<p>$$ p+2=5 \\implies p=3. $$</p>\n<p>इस प्रकार,</p>\n<p>$$ r=1,\\qquad p=3. $$</p>\n<p><strong>चरण 2: द्विघात समीकरण बनाएं</strong></p>\n<p>अब समीकरण बन जाता है</p>\n<p>$$ x^2-3x+q=0. $$</p>\n<p>हम चाहते हैं कि दोनों मूल $(0,2)$ में स्थित हों।</p>\n<p>माना मूल $\\alpha_1,\\alpha_2$ हैं। तब</p>\n<p>$$ \\alpha_1+\\alpha_2=3,\\qquad \\alpha_1\\alpha_2=q. $$</p>\n<p>चूंकि दोनों मूल $(0,2)$ में स्थित हैं, इसलिए आइए हम $q$ पर प्रतिबंध ज्ञात करें।</p>\n<p><strong>चरण 3: दोनों मूलों के $(0,2)$ में होने की शर्त का उपयोग करें</strong></p>\n<p>माना</p>\n<p>$$ f(x)=x^2-3x+q. $$</p>\n<p>चूंकि $x^2$ का गुणांक धनात्मक है, परवलय (parabola) ऊपर की ओर खुलता है।</p>\n<p>दोनों मूलों के $(0,2)$ में स्थित होने के लिए, हमें चाहिए:</p>\n<p><strong>1. वास्तविक मूल</strong></p>\n<p>इसलिए विविक्तकर (discriminant) ऋणेतर (non-negative) होना चाहिए:</p>\n<p>$$ \\Delta=9-4q\\ge 0 \\implies q\\le \\frac94. $$</p>\n<p><strong>2. दोनों मूल धनात्मक हों</strong></p>\n<p>चूंकि मूलों का गुणनफल $q$ है,</p>\n<p>$$ q>0. $$</p>\n<p><strong>3. दोनों मूल $2$ से कम हों</strong></p>\n<p>अब $x=2$ पर मान की जाँच करें:</p>\n<p>$$ f(2)=4-6+q=q-2. $$</p>\n<p>यदि दोनों मूल $2$ से कम हैं, तो ऊपर की ओर खुलने वाले परवलय के लिए, बिंदु $x=2$ दोनों मूलों के दाईं ओर स्थित होता है, इसलिए हमें चाहिए</p>\n<p>$$ f(2)>0. $$</p>\n<p>इस प्रकार,</p>\n<p>$$ q-2>0 \\implies q>2. $$</p>\n<p>अब संयोजित (combine) करें:</p>\n<p>$$ 2 < q\\le \\frac94. $$</p>\n<p>इसलिए $q$ के सभी संभावित मानों का समुच्चय है</p>\n<p>$$ (\\alpha,\\beta]=(2,\\tfrac94]. $$</p>\n<p>अतः,</p>\n<p>$$ \\alpha=2,\\qquad \\beta=\\frac94. $$</p>\n<p>इसलिए,</p>\n<p>$$ 4(\\alpha+\\beta)=4\\left(2+\\frac94\\right) =4\\left(\\frac{17}{4}\\right)=17. $$</p>\n<p><strong>अंतिम उत्तर</strong></p>\n<p>$$ \\boxed{17} $$</p>\n<p>इसलिए, सही विकल्प <strong>विकल्प C</strong> है।</p>"
              }
            },
            "section": [
              "chapter",
              "paper"
            ],
            "subject": "mathematics",
            "timeAllotted": 144000,
            "topic": "location-of-roots",
            "type": "mcq",
            "year": 2026,
            "isOutOfSyllabus": false,
            "isBonus": false,
            "tags": [],
            "yearKey": "jee-main-2026-online-6th-april-evening-shift",
            "bookmark": {
              "en": {
                "title": "JEE Main 2026 (Online) 6th April Evening Shift",
                "subTitle": "Quadratic Equation and Inequalities • Mathematics",
                "excerpt": "Let $\\mathop {\\lim }\\limits_{x \\to 2} \\frac{(\\tan (x-2))\\left(\\mathrm{r} x^2+(\\mathrm{p}-2) x-2 \\mathrm{p}\\right)}{(x-2)^2}=5$ for some $\\mathrm{r}, \\mathrm{p} \\in \\boldsymbol{R}$. If the set of all possible values of q , such that the root..."
              },
              "hi": {
                "title": "JEE Main 2026 (Online) 6th April Evening Shift",
                "subTitle": "Quadratic Equation and Inequalities • Mathematics",
                "excerpt": "माना किसी $\\mathrm{r}, \\mathrm{p} \\in \\mathbf{R}$ के लिये, $\\lim _{x \\rightarrow 2} \\frac{(\\tan (x-2))\\left(\\mathrm{r} x^2+(\\mathrm{p}-2) x-2 \\mathrm{p}\\right)}{(x-2)^2}=5$ है। यदि q के सभी संभव मानों, जिनके लिए समीकरण $\\mathrm{r} x^2-\\math..."
              }
            },
            "questionId": "mnsik7wf",
            "from": "pq"
          },
          {
            "question_id": "mnsik7vm",
            "chapter": "vector-algebra",
            "chapterGroup": "algebra",
            "country": "in",
            "difficulty": "medium",
            "exam": "jee-main",
            "examGroup": "jee",
            "languages": [
              "en",
              "hi"
            ],
            "marks": 4,
            "negMarks": 1,
            "paperId": "jee-main-2026-online-6th-april-evening-shift",
            "paperTitle": "JEE Main 2026 (Online) 6th April Evening Shift",
            "permalink": "plet-overrightarrowmathrma2-hati3-hatj3-h-jee-main-mathematics-trigonometric-functions-and-equations-z8jmk7p5kd0ouesr",
            "question": {
              "en": {
                "comprehension": null,
                "direction": null,
                "content": "<p>Let $\\overrightarrow{\\mathrm{a}}=2 \\hat{i}+3 \\hat{j}+3 \\hat{k}$ and $\\overrightarrow{\\mathrm{b}}=6 \\hat{i}+3 \\hat{j}+3 \\hat{k}$. Then the square of the area of the triangle with adjacent sides determined by the vectors $(2 \\vec{a}+3 \\vec{b})$ and $(\\vec{a}-\\vec{b})$ is :</p>\n",
                "options": [
                  {
                    "identifier": "A",
                    "content": "<p>450</p>\n"
                  },
                  {
                    "identifier": "B",
                    "content": "<p>900</p>\n"
                  },
                  {
                    "identifier": "C",
                    "content": "<p>1800</p>\n"
                  },
                  {
                    "identifier": "D",
                    "content": "<p>2400</p>"
                  }
                ],
                "explanation": "<p>Given</p>\n<p>$$ \\vec{a} = 2\\hat{i} + 3\\hat{j} + 3\\hat{k}, \\qquad \\vec{b} = 6\\hat{i} + 3\\hat{j} + 3\\hat{k} $$</p>\n<p>We need the square of the area of the triangle whose adjacent sides are</p>\n<p>$$ 2\\vec{a} + 3\\vec{b} \\quad \\text{and} \\quad \\vec{a} - \\vec{b} $$</p>\n<p>For two adjacent sides $\\vec{u}$ and $\\vec{v}$, area of triangle is</p>\n<p>$$ \\frac{1}{2} |\\vec{u} \\times \\vec{v}| $$</p>\n<p>So, square of the area is</p>\n<p>$$ \\left( \\frac{1}{2} |\\vec{u} \\times \\vec{v}| \\right)^2 = \\frac{1}{4} |\\vec{u} \\times \\vec{v}|^2 $$</p>\n<p>Let</p>\n<p>$$ \\vec{u} = 2\\vec{a} + 3\\vec{b}, \\qquad \\vec{v} = \\vec{a} - \\vec{b} $$</p>\n<p>First find $\\vec{u}$:</p>\n<p>$$ 2\\vec{a} = 2(2\\hat{i}+3\\hat{j}+3\\hat{k}) = 4\\hat{i}+6\\hat{j}+6\\hat{k} $$</p>\n<p>$$ 3\\vec{b} = 3(6\\hat{i}+3\\hat{j}+3\\hat{k}) = 18\\hat{i}+9\\hat{j}+9\\hat{k} $$</p>\n<p>Therefore,</p>\n<p>$$ \\vec{u} = 2\\vec{a}+3\\vec{b} = 22\\hat{i}+15\\hat{j}+15\\hat{k} $$</p>\n<p>Now find $\\vec{v}$:</p>\n<p>$$ \\vec{v} = \\vec{a}-\\vec{b} = (2-6)\\hat{i} + (3-3)\\hat{j} + (3-3)\\hat{k} = -4\\hat{i} $$</p>\n<p>Now compute $\\vec{u} \\times \\vec{v}$:</p>\n<p>$$ \\vec{u} \\times \\vec{v} = \\begin{vmatrix} \\hat{i} & \\hat{j} & \\hat{k} \\\\ 22 & 15 & 15 \\\\ -4 & 0 & 0 \\end{vmatrix} $$</p>\n<p>Expanding,</p>\n<p>$$ \\vec{u} \\times \\vec{v} = \\hat{i}(15\\cdot 0 - 15\\cdot 0) - \\hat{j}(22\\cdot 0 - 15\\cdot (-4)) + \\hat{k}(22\\cdot 0 - 15\\cdot (-4)) $$</p>\n<p>$$ = 0\\hat{i} - 60\\hat{j} + 60\\hat{k} $$</p>\n<p>So,</p>\n<p>$$ |\\vec{u} \\times \\vec{v}|^2 = 0^2 + (-60)^2 + 60^2 = 3600 + 3600 = 7200 $$</p>\n<p>Hence square of the area of the triangle is</p>\n<p>$$ \\frac{1}{4} \\times 7200 = 1800 $$</p>\n<p>Therefore, the correct answer is</p>\n<p>$$ \\boxed{1800} $$</p>\n<p>So, Option C is correct.</p>"
              },
              "hi": {
                "direction": null,
                "comprehension": null,
                "content": "<p>माना $\\overrightarrow{\\mathrm{a}}=2 \\hat{i}+3 \\hat{j}+3 \\hat{k}$ और $\\overrightarrow{\\mathrm{b}}=6 \\hat{i}+3 \\hat{j}+3 \\hat{k}$ हैं। तो उस त्रिभुज, जिसकी संलग्न भुजायें सदिशों $(2 \\overrightarrow{\\mathrm{a}}+3 \\overrightarrow{\\mathrm{~b}})$ और $(\\vec{a}-\\vec{b})$ से निर्धारित हैं, के क्षेत्रफल का वर्ग है :</p>",
                "options": [
                  {
                    "identifier": "A",
                    "content": "<p>450</p>\n"
                  },
                  {
                    "identifier": "B",
                    "content": "<p>900</p>\n"
                  },
                  {
                    "identifier": "C",
                    "content": "<p>1800</p>\n"
                  },
                  {
                    "identifier": "D",
                    "content": "<p>2400</p>"
                  }
                ],
                "explanation": "<p>दिया गया है</p>\n<p>$$ \\vec{a} = 2\\hat{i} + 3\\hat{j} + 3\\hat{k}, \\qquad \\vec{b} = 6\\hat{i} + 3\\hat{j} + 3\\hat{k} $$</p>\n<p>हमें उस त्रिभुज के क्षेत्रफल का वर्ग ज्ञात करना है जिसकी संलग्न भुजाएँ हैं</p>\n<p>$$ 2\\vec{a} + 3\\vec{b} \\quad \\text{और} \\quad \\vec{a} - \\vec{b} $$</p>\n<p>दो संलग्न भुजाओं $\\vec{u}$ और $\\vec{v}$ के लिए, त्रिभुज का क्षेत्रफल होता है</p>\n<p>$$ \\frac{1}{2} |\\vec{u} \\times \\vec{v}| $$</p>\n<p>अतः, क्षेत्रफल का वर्ग है</p>\n<p>$$ \\left( \\frac{1}{2} |\\vec{u} \\times \\vec{v}| \\right)^2 = \\frac{1}{4} |\\vec{u} \\times \\vec{v}|^2 $$</p>\n<p>माना</p>\n<p>$$ \\vec{u} = 2\\vec{a} + 3\\vec{b}, \\qquad \\vec{v} = \\vec{a} - \\vec{b} $$</p>\n<p>पहले $\\vec{u}$ ज्ञात करते हैं:</p>\n<p>$$ 2\\vec{a} = 2(2\\hat{i}+3\\hat{j}+3\\hat{k}) = 4\\hat{i}+6\\hat{j}+6\\hat{k} $$</p>\n<p>$$ 3\\vec{b} = 3(6\\hat{i}+3\\hat{j}+3\\hat{k}) = 18\\hat{i}+9\\hat{j}+9\\hat{k} $$</p>\n<p>इसलिए,</p>\n<p>$$ \\vec{u} = 2\\vec{a}+3\\vec{b} = 22\\hat{i}+15\\hat{j}+15\\hat{k} $$</p>\n<p>अब $\\vec{v}$ ज्ञात करते हैं:</p>\n<p>$$ \\vec{v} = \\vec{a}-\\vec{b} = (2-6)\\hat{i} + (3-3)\\hat{j} + (3-3)\\hat{k} = -4\\hat{i} $$</p>\n<p>अब $\\vec{u} \\times \\vec{v}$ की गणना करते हैं:</p>\n<p>$$ \\vec{u} \\times \\vec{v} = \\begin{vmatrix} \\hat{i} & \\hat{j} & \\hat{k} \\\\ 22 & 15 & 15 \\\\ -4 & 0 & 0 \\end{vmatrix} $$</p>\n<p>प्रसार करने पर,</p>\n<p>$$ \\vec{u} \\times \\vec{v} = \\hat{i}(15\\cdot 0 - 15\\cdot 0) - \\hat{j}(22\\cdot 0 - 15\\cdot (-4)) + \\hat{k}(22\\cdot 0 - 15\\cdot (-4)) $$</p>\n<p>$$ = 0\\hat{i} - 60\\hat{j} + 60\\hat{k} $$</p>\n<p>अतः,</p>\n<p>$$ |\\vec{u} \\times \\vec{v}|^2 = 0^2 + (-60)^2 + 60^2 = 3600 + 3600 = 7200 $$</p>\n<p>अतः त्रिभुज के क्षेत्रफल का वर्ग है</p>\n<p>$$ \\frac{1}{4} \\times 7200 = 1800 $$</p>\n<p>इसलिए, सही उत्तर है</p>\n<p>$$ \\boxed{1800} $$</p>\n<p>अतः, विकल्प C सही है।</p>"
              }
            },
            "section": [
              "chapter",
              "paper"
            ],
            "subject": "mathematics",
            "timeAllotted": 144000,
            "topic": "vector-or-cross-product-of-two-vectors-and-its-applications",
            "type": "mcq",
            "year": 2026,
            "isOutOfSyllabus": false,
            "isBonus": false,
            "tags": [],
            "yearKey": "jee-main-2026-online-6th-april-evening-shift",
            "bookmark": {
              "en": {
                "title": "JEE Main 2026 (Online) 6th April Evening Shift",
                "subTitle": "Vector Algebra • Mathematics",
                "excerpt": "Let $\\overrightarrow{\\mathrm{a}}=2 \\hat{i}+3 \\hat{j}+3 \\hat{k}$ and $\\overrightarrow{\\mathrm{b}}=6 \\hat{i}+3 \\hat{j}+3 \\hat{k}$. Then the square of the area of the triangle with adjacent sides determined by the vectors $(2 \\vec{a}+3 \\vec{b}..."
              },
              "hi": {
                "title": "JEE Main 2026 (Online) 6th April Evening Shift",
                "subTitle": "Vector Algebra • Mathematics",
                "excerpt": "माना $\\overrightarrow{\\mathrm{a}}=2 \\hat{i}+3 \\hat{j}+3 \\hat{k}$ और $\\overrightarrow{\\mathrm{b}}=6 \\hat{i}+3 \\hat{j}+3 \\hat{k}$ हैं। तो उस त्रिभुज, जिसकी संलग्न भुजायें सदिशों $(2 \\overrightarrow{\\mathrm{a}}+3 \\overrightarrow{\\mathrm{~b}})$..."
              }
            },
            "questionId": "mnsik7vm",
            "from": "pq"
          },
          {
            "question_id": "mnsik7us",
            "chapter": "3d-geometry",
            "chapterGroup": "algebra",
            "country": "in",
            "difficulty": "easy",
            "exam": "jee-main",
            "examGroup": "jee",
            "languages": [
              "en",
              "hi"
            ],
            "marks": 4,
            "negMarks": 1,
            "paperId": "jee-main-2026-online-6th-april-evening-shift",
            "paperTitle": "JEE Main 2026 (Online) 6th April Evening Shift",
            "permalink": "pthe-shortest-distance-between-the-lines-fracx-41f-jee-main-mathematics-trigonometric-functions-and-equations-ivtn7xtnoi4w4gby",
            "question": {
              "en": {
                "comprehension": null,
                "direction": null,
                "content": "<p>The shortest distance between the lines $\\frac{x-4}{1}=\\frac{y-3}{2}=\\frac{z-2}{-3}$ and $\\frac{x+2}{2}=\\frac{y-6}{4}=\\frac{z-5}{-5}$ is:</p>",
                "options": [
                  {
                    "identifier": "A",
                    "content": "<p>$$ \\frac{5 \\sqrt{6}}{6} $$</p>"
                  },
                  {
                    "identifier": "B",
                    "content": "<p>$$ 2 \\sqrt{5} $$</p>\n"
                  },
                  {
                    "identifier": "C",
                    "content": "<p>$$ 3 \\sqrt{5} $$</p>\n"
                  },
                  {
                    "identifier": "D",
                    "content": "<p>$$ 4 \\sqrt{5} $$</p>"
                  }
                ],
                "explanation": "<p>For the two lines</p>\n<p>$$ \\frac{x-4}{1}=\\frac{y-3}{2}=\\frac{z-2}{-3} $$</p>\n<p>and</p>\n<p>$$ \\frac{x+2}{2}=\\frac{y-6}{4}=\\frac{z-5}{-5}, $$</p>\n<p>we use the NCERT formula for the shortest distance between two skew lines:</p>\n<p>$$ \\text{Shortest distance}= \\frac{\\left|(\\vec{a_2}-\\vec{a_1})\\cdot(\\vec{b_1}\\times \\vec{b_2})\\right|}{\\left|\\vec{b_1}\\times \\vec{b_2}\\right|} $$</p>\n<p>where:</p>\n<ul>\n<li><p>$\\vec{a_1}$ is a point on the first line</p></li>\n<li><p>$\\vec{a_2}$ is a point on the second line</p></li>\n<li><p>$\\vec{b_1}, \\vec{b_2}$ are direction vectors of the two lines</p></li>\n</ul>\n<p>Step 1: Identify points and direction vectors</p>\n<p>From the first line,</p>\n<p>$$ \\frac{x-4}{1}=\\frac{y-3}{2}=\\frac{z-2}{-3} $$</p>\n<p>a point on it is</p>\n<p>$$ A(4,3,2) $$</p>\n<p>and its direction vector is</p>\n<p>$$ \\vec{b_1}=\\hat{i}+2\\hat{j}-3\\hat{k} $$</p>\n<p>From the second line,</p>\n<p>$$ \\frac{x+2}{2}=\\frac{y-6}{4}=\\frac{z-5}{-5} $$</p>\n<p>a point on it is</p>\n<p>$$ B(-2,6,5) $$</p>\n<p>and its direction vector is</p>\n<p>$$ \\vec{b_2}=2\\hat{i}+4\\hat{j}-5\\hat{k} $$</p>\n<p>Step 2: Find $\\vec{AB}$</p>\n<p>$$ \\vec{AB}=B-A=(-2-4,\\ 6-3,\\ 5-2)=(-6,3,3) $$</p>\n<p>So,</p>\n<p>$$ \\vec{AB}=-6\\hat{i}+3\\hat{j}+3\\hat{k} $$</p>\n<p>Step 3: Find $\\vec{b_1}\\times \\vec{b_2}$</p>\n<p>$$ \\vec{b_1}\\times \\vec{b_2} = \\begin{vmatrix} \\hat{i} & \\hat{j} & \\hat{k}\\\\ 1 & 2 & -3\\\\ 2 & 4 & -5 \\end{vmatrix} $$</p>\n<p>Expanding,</p>\n<p>$$ = \\hat{i}\\left(2(-5)-(-3)(4)\\right) -\\hat{j}\\left(1(-5)-(-3)(2)\\right) +\\hat{k}\\left(1\\cdot 4-2\\cdot 2\\right) $$</p>\n<p>$$ = \\hat{i}(-10+12)-\\hat{j}(-5+6)+\\hat{k}(4-4) $$</p>\n<p>$$ = 2\\hat{i}-\\hat{j}+0\\hat{k} $$</p>\n<p>So,</p>\n<p>$$ \\vec{b_1}\\times \\vec{b_2}=(2,-1,0) $$</p>\n<p>Its magnitude is</p>\n<p>$$ \\left|\\vec{b_1}\\times \\vec{b_2}\\right| =\\sqrt{2^2+(-1)^2+0^2} =\\sqrt{5} $$</p>\n<p>Step 4: Find scalar triple product</p>\n<p>$$ \\vec{AB}\\cdot(\\vec{b_1}\\times \\vec{b_2}) =(-6,3,3)\\cdot(2,-1,0) $$</p>\n<p>$$ = (-6)(2)+(3)(-1)+(3)(0) $$</p>\n<p>$$ = -12-3=-15 $$</p>\n<p>So,</p>\n<p>$$ \\left| \\vec{AB}\\cdot(\\vec{b_1}\\times \\vec{b_2}) \\right|=15 $$</p>\n<p>Step 5: Find shortest distance</p>\n<p>$$ d=\\frac{15}{\\sqrt{5}}=3\\sqrt{5} $$</p>\n<p>Hence, the shortest distance is</p>\n<p>$$ \\boxed{3\\sqrt{5}} $$</p>\n<p>So, the correct option is:</p>\n<p>$$ \\boxed{\\text{Option C}} $$</p>"
              },
              "hi": {
                "direction": null,
                "comprehension": null,
                "content": "<p>रेखाओं $\\frac{x-4}{1}=\\frac{y-3}{2}=\\frac{z-2}{-3}$ और $\\frac{x+2}{2}=\\frac{y-6}{4}=\\frac{z-5}{-5}$ के बीच न्यूनतम दूरी है :</p>\n\n\n",
                "options": [
                  {
                    "identifier": "A",
                    "content": "<p>$\\frac{5 \\sqrt{6}}{6}$</p>"
                  },
                  {
                    "identifier": "B",
                    "content": "<p>$2 \\sqrt{5}$</p>"
                  },
                  {
                    "identifier": "C",
                    "content": "<p>$3 \\sqrt{5}$</p>\n"
                  },
                  {
                    "identifier": "D",
                    "content": "<p>$4 \\sqrt{5}$</p>"
                  }
                ],
                "explanation": "<p>दो रेखाओं</p>\n<p>$$ \\frac{x-4}{1}=\\frac{y-3}{2}=\\frac{z-2}{-3} $$</p>\n<p>और</p>\n<p>$$ \\frac{x+2}{2}=\\frac{y-6}{4}=\\frac{z-5}{-5}, $$</p>\n<p>के लिए हम दो विषमतलीय (skew) रेखाओं के बीच की न्यूनतम दूरी के लिए NCERT सूत्र का उपयोग करते हैं:</p>\n<p>$$ \\text{न्यूनतम दूरी}= \\frac{\\left|(\\vec{a_2}-\\vec{a_1})\\cdot(\\vec{b_1}\\times \\vec{b_2})\\right|}{\\left|\\vec{b_1}\\times \\vec{b_2}\\right|} $$</p>\n<p>जहाँ:</p>\n<ul>\n<li><p>$\\vec{a_1}$ पहली रेखा पर एक बिंदु है</p></li>\n<li><p>$\\vec{a_2}$ दूसरी रेखा पर एक बिंदु है</p></li>\n<li><p>$\\vec{b_1}, \\vec{b_2}$ दोनों रेखाओं के दिशा सदिश हैं</p></li>\n</ul>\n<p>चरण 1: बिंदु और दिशा सदिश की पहचान करें</p>\n<p>पहली रेखा से,</p>\n<p>$$ \\frac{x-4}{1}=\\frac{y-3}{2}=\\frac{z-2}{-3} $$</p>\n<p>इस पर एक बिंदु है</p>\n<p>$$ A(4,3,2) $$</p>\n<p>और इसका दिशा सदिश है</p>\n<p>$$ \\vec{b_1}=\\hat{i}+2\\hat{j}-3\\hat{k} $$</p>\n<p>दूसरी रेखा से,</p>\n<p>$$ \\frac{x+2}{2}=\\frac{y-6}{4}=\\frac{z-5}{-5} $$</p>\n<p>इस पर एक बिंदु है</p>\n<p>$$ B(-2,6,5) $$</p>\n<p>और इसका दिशा सदिश है</p>\n<p>$$ \\vec{b_2}=2\\hat{i}+4\\hat{j}-5\\hat{k} $$</p>\n<p>चरण 2: $\\vec{AB}$ ज्ञात करें</p>\n<p>$$ \\vec{AB}=B-A=(-2-4,\\ 6-3,\\ 5-2)=(-6,3,3) $$</p>\n<p>अतः,</p>\n<p>$$ \\vec{AB}=-6\\hat{i}+3\\hat{j}+3\\hat{k} $$</p>\n<p>चरण 3: $\\vec{b_1}\\times \\vec{b_2}$ ज्ञात करें</p>\n<p>$$ \\vec{b_1}\\times \\vec{b_2} = \\begin{vmatrix} \\hat{i} & \\hat{j} & \\hat{k}\\\\ 1 & 2 & -3\\\\ 2 & 4 & -5 \\end{vmatrix} $$</p>\n<p>विस्तार करने पर,</p>\n<p>$$ = \\hat{i}\\left(2(-5)-(-3)(4)\\right) -\\hat{j}\\left(1(-5)-(-3)(2)\\right) +\\hat{k}\\left(1\\cdot 4-2\\cdot 2\\right) $$</p>\n<p>$$ = \\hat{i}(-10+12)-\\hat{j}(-5+6)+\\hat{k}(4-4) $$</p>\n<p>$$ = 2\\hat{i}-\\hat{j}+0\\hat{k} $$</p>\n<p>अतः,</p>\n<p>$$ \\vec{b_1}\\times \\vec{b_2}=(2,-1,0) $$</p>\n<p>इसका परिमाण है</p>\n<p>$$ \\left|\\vec{b_1}\\times \\vec{b_2}\\right| =\\sqrt{2^2+(-1)^2+0^2} =\\sqrt{5} $$</p>\n<p>चरण 4: अदिश त्रिगुणन (scalar triple product) ज्ञात करें</p>\n<p>$$ \\vec{AB}\\cdot(\\vec{b_1}\\times \\vec{b_2}) =(-6,3,3)\\cdot(2,-1,0) $$</p>\n<p>$$ = (-6)(2)+(3)(-1)+(3)(0) $$</p>\n<p>$$ = -12-3=-15 $$</p>\n<p>अतः,</p>\n<p>$$ \\left| \\vec{AB}\\cdot(\\vec{b_1}\\times \\vec{b_2}) \\right|=15 $$</p>\n<p>चरण 5: न्यूनतम दूरी ज्ञात करें</p>\n<p>$$ d=\\frac{15}{\\sqrt{5}}=3\\sqrt{5} $$</p>\n<p>इसलिए, न्यूनतम दूरी है</p>\n<p>$$ \\boxed{3\\sqrt{5}} $$</p>\n<p>अतः, सही विकल्प है:</p>\n<p>$$ \\boxed{\\text{विकल्प C}} $$</p>"
              }
            },
            "section": [
              "chapter",
              "paper"
            ],
            "subject": "mathematics",
            "timeAllotted": 144000,
            "topic": "lines-in-space",
            "type": "mcq",
            "year": 2026,
            "isOutOfSyllabus": false,
            "isBonus": false,
            "tags": [],
            "yearKey": "jee-main-2026-online-6th-april-evening-shift",
            "bookmark": {
              "en": {
                "title": "JEE Main 2026 (Online) 6th April Evening Shift",
                "subTitle": "3d Geometry • Mathematics",
                "excerpt": "The shortest distance between the lines $\\frac{x-4}{1}=\\frac{y-3}{2}=\\frac{z-2}{-3}$ and $\\frac{x+2}{2}=\\frac{y-6}{4}=\\frac{z-5}{-5}$ is:"
              },
              "hi": {
                "title": "JEE Main 2026 (Online) 6th April Evening Shift",
                "subTitle": "3d Geometry • Mathematics",
                "excerpt": "रेखाओं $\\frac{x-4}{1}=\\frac{y-3}{2}=\\frac{z-2}{-3}$ और $\\frac{x+2}{2}=\\frac{y-6}{4}=\\frac{z-5}{-5}$ के बीच न्यूनतम दूरी है :\n\n\n"
              }
            },
            "questionId": "mnsik7us",
            "from": "pq"
          },
          {
            "question_id": "mnsik7tx",
            "chapter": "inverse-trigonometric-functions",
            "chapterGroup": "trigonometry",
            "country": "in",
            "difficulty": "medium",
            "exam": "jee-main",
            "examGroup": "jee",
            "languages": [
              "en",
              "hi"
            ],
            "marks": 4,
            "negMarks": 1,
            "paperId": "jee-main-2026-online-6th-april-evening-shift",
            "paperTitle": "JEE Main 2026 (Online) 6th April Evening Shift",
            "permalink": "pif-sin-lefttan--1x-sqrt2rightcot-left-jee-main-mathematics-trigonometric-functions-and-equations-vjtlpqvp9jiuufe2",
            "question": {
              "en": {
                "comprehension": null,
                "direction": null,
                "content": "<p>If $\\sin \\left(\\tan ^{-1}(x \\sqrt{2})\\right)=\\cot \\left(\\sin ^{-1} \\sqrt{1-x^2}\\right), x \\in(0,1)$, then the value of $x$ is:</p>\n",
                "options": [
                  {
                    "identifier": "A",
                    "content": "<p>$\\frac{1}{2}$</p>\n"
                  },
                  {
                    "identifier": "B",
                    "content": "<p>${\\frac{1}{3}}$\n"
                  },
                  {
                    "identifier": "C",
                    "content": " $\\frac{2}{3}$ \n"
                  },
                  {
                    "identifier": "D",
                    "content": "$\\frac{5}{8}$</p>"
                  }
                ],
                "explanation": "<p>For $x\\in(0,1)$, let $\\theta=\\tan^{-1}(x\\sqrt{2})$, an acute angle with $\\tan\\theta=x\\sqrt{2}$, so</p>\n<p>$$\\sin\\left(\\tan^{-1}(x\\sqrt{2})\\right)=\\frac{x\\sqrt{2}}{\\sqrt{1+2x^2}}$$</p>\n<p>Let $\\phi=\\sin^{-1}\\sqrt{1-x^2}$, an acute angle with $\\sin\\phi=\\sqrt{1-x^2}$ and $\\cos\\phi=\\sqrt{1-(1-x^2)}=x$, so</p>\n<p>$$\\cot\\left(\\sin^{-1}\\sqrt{1-x^2}\\right)=\\frac{x}{\\sqrt{1-x^2}}$$</p>\n<p>Equating the two and cancelling $x\\neq 0$:</p>\n<p>$$\\frac{\\sqrt{2}}{\\sqrt{1+2x^2}}=\\frac{1}{\\sqrt{1-x^2}}\\Rightarrow 2(1-x^2)=1+2x^2\\Rightarrow x^2=\\frac{1}{4}$$</p>\n<p>Since $x\\in(0,1)$, $x=\\dfrac{1}{2}$.</p>\n<p>Hence, the correct option is (A).</p>"
              },
              "hi": {
                "direction": null,
                "comprehension": null,
                "content": "<p>यदि $\\sin \\left(\\tan ^{-1}(x \\sqrt{2})\\right)=\\cot \\left(\\sin ^{-1} \\sqrt{1-x^2}\\right), x \\in(0,1)$ हैं, तो $x$ का मान है :</p>\n",
                "options": [
                  {
                    "identifier": "A",
                    "content": "<p>$\\frac{1}{2}$</p>\n\n"
                  },
                  {
                    "identifier": "B",
                    "content": "<p>$\\frac{1}{3}$</p>"
                  },
                  {
                    "identifier": "C",
                    "content": "<p>$\\frac{2}{3}$</p>\n"
                  },
                  {
                    "identifier": "D",
                    "content": "<p>$\\frac{5}{8}$</p>"
                  }
                ],
                "explanation": "<p>$x\\in(0,1)$ के लिए, माना $\\theta=\\tan^{-1}(x\\sqrt{2})$, जो न्यून कोण है और $\\tan\\theta=x\\sqrt{2}$ है, अतः</p>\n<p>$$\\sin\\left(\\tan^{-1}(x\\sqrt{2})\\right)=\\frac{x\\sqrt{2}}{\\sqrt{1+2x^2}}$$</p>\n<p>माना $\\phi=\\sin^{-1}\\sqrt{1-x^2}$, जो न्यून कोण है और $\\sin\\phi=\\sqrt{1-x^2}$ तथा $\\cos\\phi=\\sqrt{1-(1-x^2)}=x$ है, अतः</p>\n<p>$$\\cot\\left(\\sin^{-1}\\sqrt{1-x^2}\\right)=\\frac{x}{\\sqrt{1-x^2}}$$</p>\n<p>दोनों को बराबर रखने और $x\\neq 0$ से काटने पर :</p>\n<p>$$\\frac{\\sqrt{2}}{\\sqrt{1+2x^2}}=\\frac{1}{\\sqrt{1-x^2}}\\Rightarrow 2(1-x^2)=1+2x^2\\Rightarrow x^2=\\frac{1}{4}$$</p>\n<p>चूँकि $x\\in(0,1)$, इसलिए $x=\\dfrac{1}{2}$।</p>\n<p>अतः, सही विकल्प (A) है।</p>"
              }
            },
            "section": [
              "chapter",
              "paper"
            ],
            "subject": "mathematics",
            "timeAllotted": 144000,
            "topic": "properties-of-inverse-trigonometric-functions",
            "type": "mcq",
            "year": 2026,
            "isOutOfSyllabus": false,
            "isBonus": false,
            "tags": [],
            "yearKey": "jee-main-2026-online-6th-april-evening-shift",
            "bookmark": {
              "en": {
                "title": "JEE Main 2026 (Online) 6th April Evening Shift",
                "subTitle": "Inverse Trigonometric Functions • Mathematics",
                "excerpt": "If $\\sin \\left(\\tan ^{-1}(x \\sqrt{2})\\right)=\\cot \\left(\\sin ^{-1} \\sqrt{1-x^2}\\right), x \\in(0,1)$, then the value of $x$ is:\n"
              },
              "hi": {
                "title": "JEE Main 2026 (Online) 6th April Evening Shift",
                "subTitle": "Inverse Trigonometric Functions • Mathematics",
                "excerpt": "यदि $\\sin \\left(\\tan ^{-1}(x \\sqrt{2})\\right)=\\cot \\left(\\sin ^{-1} \\sqrt{1-x^2}\\right), x \\in(0,1)$ हैं, तो $x$ का मान है :\n"
              }
            },
            "questionId": "mnsik7tx",
            "from": "pq"
          },
          {
            "question_id": "mnsik7t4",
            "chapter": "ellipse",
            "chapterGroup": "coordinate-geometry",
            "country": "in",
            "difficulty": "medium",
            "exam": "jee-main",
            "examGroup": "jee",
            "languages": [
              "en",
              "hi"
            ],
            "marks": 4,
            "negMarks": 1,
            "paperId": "jee-main-2026-online-6th-april-evening-shift",
            "paperTitle": "JEE Main 2026 (Online) 6th April Evening Shift",
            "permalink": "plet-x9-be-a-directrix-of-an-ellipse-e--whose-centre-i-jee-main-mathematics-trigonometric-functions-and-equations-q8cyudzvmvk815ri",
            "question": {
              "en": {
                "comprehension": null,
                "direction": null,
                "content": "<p>Let $x=9$ be a directrix of an ellipse E , whose centre is at the origin and eccentricity is $\\frac{1}{3}$. Let $\\mathrm{P}(\\alpha, 0)$, $\\alpha>0$, be a focus of E and AB be a chord passing through P . Then the locus of the mid point of AB is :</p>\n",
                "options": [
                  {
                    "identifier": "A",
                    "content": "<p>$$ 9 y^2=8 x(1-x) $$</p>\n"
                  },
                  {
                    "identifier": "B",
                    "content": "<p>$$ 3 y^2=4 x(1-x) $$</p>\n"
                  },
                  {
                    "identifier": "C",
                    "content": "<p>$$ 9 y^2=8 x(x-1) $$</p>\n"
                  },
                  {
                    "identifier": "D",
                    "content": "<p>$$ 3 y^2=4 x(x-1) $$</p>"
                  }
                ],
                "explanation": "<p>Since the centre of the ellipse is at the origin and one directrix is $x=9$, the major axis is along the $x$-axis.</p>\n<p>Let the ellipse be</p>\n<p>$$ \\frac{x^2}{a^2}+\\frac{y^2}{b^2}=1 $$</p>\n<p>with eccentricity</p>\n<p>$$ e=\\frac{1}{3} $$</p>\n<p>For an ellipse with major axis along the $x$-axis, the directrices are</p>\n<p>$$ x=\\pm \\frac{a}{e} $$</p>\n<p>Given one directrix is $x=9$, so</p>\n<p>$$ \\frac{a}{e}=9 $$</p>\n<p>Since $e=\\frac13$,</p>\n<p>$$ a=9\\cdot \\frac13=3 $$</p>\n<p>Also,</p>\n<p>$$ c=ae=3\\cdot \\frac13=1 $$</p>\n<p>So the focus $P(\\alpha,0)$ is</p>\n<p>$$ P=(1,0) $$</p>\n<p>Hence $\\alpha=1$.</p>\n<p>Now,</p>\n<p>$$ b^2=a^2(1-e^2)=9\\left(1-\\frac19\\right)=9\\cdot \\frac89=8 $$</p>\n<p>Therefore the ellipse is</p>\n<p>$$ \\frac{x^2}{9}+\\frac{y^2}{8}=1 $$</p>\n\n<p>Let the midpoint of chord $AB$ passing through the focus $(1,0)$ be $(h,k)$.</p>\n<p>For the ellipse</p>\n<p>$$ \\frac{x^2}{9}+\\frac{y^2}{8}=1 $$</p>\n<p>the equation of the chord whose midpoint is $(h,k)$ is given by the NCERT midpoint formula:</p>\n<p>$$ \\frac{xx_1}{9}+\\frac{yy_1}{8}=\\frac{x_1^2}{9}+\\frac{y_1^2}{8} $$</p>\n<p>So here the chord with midpoint $(h,k)$ is</p>\n<p>$$ \\frac{xh}{9}+\\frac{yk}{8}=\\frac{h^2}{9}+\\frac{k^2}{8} $$</p>\n<p>Since this chord passes through the focus $(1,0)$, substitute $(x,y)=(1,0)$:</p>\n<p>$$ \\frac{h}{9}=\\frac{h^2}{9}+\\frac{k^2}{8} $$</p>\n<p>Multiply by $72$:</p>\n<p>$$ 8h=8h^2+9k^2 $$</p>\n<p>So,</p>\n<p>$$ 9k^2=8h-8h^2=8h(1-h) $$</p>\n<p>Replacing $(h,k)$ by $(x,y)$ for the locus of the midpoint, we get</p>\n<p>$$ 9y^2=8x(1-x) $$</p>\n<p>Hence the required locus is</p>\n<p>$$ \\boxed{9y^2=8x(1-x)} $$</p>\n<p>So the correct option is <strong>A</strong>.</p>"
              },
              "hi": {
                "direction": null,
                "comprehension": null,
                "content": "<p>माना एक दीर्घवृत्त E , जिसका केन्द्र मूल बिंदु पर है और उत्केन्द्रता $\\frac{1}{3}$ है, की एक नियता $x=9$ है। माना E की एक नाभि $\\mathrm{P}(\\alpha, 0), \\alpha>0$, है और जीवा AB , नाभि P से होकर जाती है। तो AB के मध्य बिंदु का बिंदुपथ है :</p>\n\n\n\n",
                "options": [
                  {
                    "identifier": "A",
                    "content": "<p>$9 y^2=8 x(1-x)$</p>"
                  },
                  {
                    "identifier": "B",
                    "content": "<p>$3 y^2=4 x(1-x)$</p>"
                  },
                  {
                    "identifier": "C",
                    "content": "<p>$9 y^2=8 x(x-1)$</p>"
                  },
                  {
                    "identifier": "D",
                    "content": "<p>$3 y^2=4 x(x-1)$</p>"
                  }
                ],
                "explanation": "<p>चूँकि दीर्घवृत्त का केंद्र मूल बिंदु पर है और एक नियता $x=9$ है, इसलिए दीर्घ अक्ष $x$-अक्ष के अनुदिश है।</p><p>माना कि दीर्घवृत्त है</p><p>$$ \\frac{x^2}{a^2}+\\frac{y^2}{b^2}=1 $$</p><p>जिसकी उत्केंद्रता</p><p>$$ e=\\frac{1}{3} $$</p><p>$x$-अक्ष के अनुदिश दीर्घ अक्ष वाले एक दीर्घवृत्त के लिए, नियताएँ होती हैं</p><p>$$ x=\\pm \\frac{a}{e} $$</p><p>दिया गया है कि एक नियता $x=9$ है, इसलिए</p><p>$$ \\frac{a}{e}=9 $$</p><p>चूँकि $e=\\frac13$ है,</p><p>$$ a=9\\cdot \\frac13=3 $$</p><p>साथ ही,</p><p>$$ c=ae=3\\cdot \\frac13=1 $$</p><p>इसलिए नाभि $P(\\alpha,0)$ है</p><p>$$ P=(1,0) $$</p><p>अतः $\\alpha=1$ है।</p><p>अब,</p><p>$$ b^2=a^2(1-e^2)=9\\left(1-\\frac19\\right)=9\\cdot \\frac89=8 $$</p><p>इसलिए दीर्घवृत्त है</p><p>$$ \\frac{x^2}{9}+\\frac{y^2}{8}=1 $$</p><p>माना कि नाभि $(1,0)$ से होकर गुजरने वाली जीवा $AB$ का मध्यबिंदु $(h,k)$ है।</p><p>दीर्घवृत्त के लिए</p><p>$$ \\frac{x^2}{9}+\\frac{y^2}{8}=1 $$</p><p>उस जीवा का समीकरण जिसका मध्यबिंदु $(h,k)$ है, NCERT मध्यबिंदु सूत्र द्वारा निम्न प्रकार दिया जाता है:</p><p>$$ \\frac{xx_1}{9}+\\frac{yy_1}{8}=\\frac{x_1^2}{9}+\\frac{y_1^2}{8} $$</p><p>इसलिए यहाँ $(h,k)$ मध्यबिंदु वाली जीवा है</p><p>$$ \\frac{xh}{9}+\\frac{yk}{8}=\\frac{h^2}{9}+\\frac{k^2}{8} $$</p><p>चूँकि यह जीवा नाभि $(1,0)$ से होकर गुजरती है, इसलिए $(x,y)=(1,0)$ प्रतिस्थापित करने पर:</p><p>$$ \\frac{h}{9}=\\frac{h^2}{9}+\\frac{k^2}{8} $$</p><p>$72$ से गुणा करने पर:</p><p>$$ 8h=8h^2+9k^2 $$</p><p>इसलिए,</p><p>$$ 9k^2=8h-8h^2=8h(1-h) $$</p><p>मध्यबिंदु के बिंदुपथ के लिए $(h,k)$ को $(x,y)$ से प्रतिस्थापित करने पर, हमें प्राप्त होता है</p><p>$$ 9y^2=8x(1-x) $$</p><p>अतः अभीष्ट बिंदुपथ है</p><p>$$ \\boxed{9y^2=8x(1-x)} $$</p><p>इसलिए सही विकल्प <strong>A</strong> है।</p>"
              }
            },
            "section": [
              "chapter",
              "paper"
            ],
            "subject": "mathematics",
            "timeAllotted": 144000,
            "topic": "chord-of-ellipse",
            "type": "mcq",
            "year": 2026,
            "isOutOfSyllabus": false,
            "isBonus": false,
            "tags": [],
            "yearKey": "jee-main-2026-online-6th-april-evening-shift",
            "bookmark": {
              "en": {
                "title": "JEE Main 2026 (Online) 6th April Evening Shift",
                "subTitle": "Ellipse • Mathematics",
                "excerpt": "Let $x=9$ be a directrix of an ellipse E , whose centre is at the origin and eccentricity is $\\frac{1}{3}$. Let $\\mathrm{P}(\\alpha, 0)$, $\\alpha>0$, be a focus of E and AB be a chord passing through P . Then the locus of the mid point of AB..."
              },
              "hi": {
                "title": "JEE Main 2026 (Online) 6th April Evening Shift",
                "subTitle": "Ellipse • Mathematics",
                "excerpt": "माना एक दीर्घवृत्त E , जिसका केन्द्र मूल बिंदु पर है और उत्केन्द्रता $\\frac{1}{3}$ है, की एक नियता $x=9$ है। माना E की एक नाभि $\\mathrm{P}(\\alpha, 0), \\alpha>0$, है और जीवा AB , नाभि P से होकर जाती है। तो AB के मध्य बिंदु का बिंदुपथ है :\n\n\n..."
              }
            },
            "questionId": "mnsik7t4",
            "from": "pq"
          },
          {
            "question_id": "mnsik7s0",
            "chapter": "hyperbola",
            "chapterGroup": "coordinate-geometry",
            "country": "in",
            "difficulty": "medium",
            "exam": "jee-main",
            "examGroup": "jee",
            "languages": [
              "en",
              "hi"
            ],
            "marks": 4,
            "negMarks": 1,
            "paperId": "jee-main-2026-online-6th-april-evening-shift",
            "paperTitle": "JEE Main 2026 (Online) 6th April Evening Shift",
            "permalink": "pthe-eccentricity-of-an-ellipse-e-with-centre-at-the-ori-jee-main-mathematics-trigonometric-functions-and-equations-1ngkoq4qbfljcdor",
            "question": {
              "en": {
                "comprehension": null,
                "direction": null,
                "content": "<p>The eccentricity of an ellipse $E$ with centre at the origin $O$ is $\\frac{\\sqrt{3}}{2}$ and its directrices are $x= \\pm \\frac{4 \\sqrt{6}}{3}$. Let $\\mathrm{H}: \\frac{x^2}{\\mathrm{a}^2}-\\frac{y^2}{\\mathrm{~b}^2}=1$ be a hyperbola whose eccentricity is equal to the length of semi-major axis of E , and whose length of latus rectum is equal to the length of minor axis of E . Then the distance between the foci of H is :</p>\n",
                "options": [
                  {
                    "identifier": "A",
                    "content": "<p>$\\frac{4 \\sqrt{2}}{\\sqrt{7}}$</p>\n"
                  },
                  {
                    "identifier": "B",
                    "content": "<p>$\\frac{4 \\sqrt{2}}{7}$</p>\n"
                  },
                  {
                    "identifier": "C",
                    "content": "<p>$\\frac{4}{\\sqrt{7}}$</p>\n"
                  },
                  {
                    "identifier": "D",
                    "content": "<p>$\\frac{8}{7}$</p>"
                  }
                ],
                "explanation": "<p>For the ellipse $E$, let its equation be</p>\n<p>$$ \\frac{x^2}{A^2}+\\frac{y^2}{B^2}=1, \\quad A>B $$</p>\n<p>since its major axis is along the $x$-axis because the directrices are of the form $x=\\text{constant}$.</p>\n<p>Given eccentricity,</p>\n<p>$$ e=\\frac{\\sqrt{3}}{2} $$</p>\n<p>For an ellipse with major axis along the $x$-axis, the directrices are</p>\n<p>$$ x=\\pm \\frac{A}{e} $$</p>\n<p>We are given</p>\n<p>$$ x=\\pm \\frac{4\\sqrt{6}}{3} $$</p>\n<p>So,</p>\n<p>$$ \\frac{A}{e}=\\frac{4\\sqrt{6}}{3} $$</p>\n<p>Substituting $e=\\frac{\\sqrt{3}}{2}$,</p>\n<p>$$ A=\\frac{\\sqrt{3}}{2}\\cdot \\frac{4\\sqrt{6}}{3} $$</p>\n<p>$$ A=\\frac{4\\sqrt{18}}{6} =\\frac{4\\cdot 3\\sqrt{2}}{6} =2\\sqrt{2} $$</p>\n<p>Thus the semi-major axis of ellipse $E$ is</p>\n<p>$$ A=2\\sqrt{2} $$</p>\n<p>Now for the ellipse,</p>\n<p>$$ B^2=A^2(1-e^2) $$</p>\n<p>Since</p>\n<p>$$ A^2=(2\\sqrt{2})^2=8 $$</p>\n<p>and</p>\n<p>$$ e^2=\\frac{3}{4} $$</p>\n<p>we get</p>\n<p>$$ B^2=8\\left(1-\\frac{3}{4}\\right)=8\\cdot \\frac{1}{4}=2 $$</p>\n<p>Hence</p>\n<p>$$ B=\\sqrt{2} $$</p>\n<p>So the length of minor axis of $E$ is</p>\n<p>$$ 2B=2\\sqrt{2} $$</p>\n<p>Now consider the hyperbola</p>\n<p>$$ H:\\frac{x^2}{a^2}-\\frac{y^2}{b^2}=1 $$</p>\n<p>Its eccentricity is equal to the length of semi-major axis of $E$, so</p>\n<p>$$ e_H=2\\sqrt{2} $$</p>\n<p>For a hyperbola,</p>\n<p>$$ e_H^2=1+\\frac{b^2}{a^2} $$</p>\n<p>Thus,</p>\n<p>$$ (2\\sqrt{2})^2=1+\\frac{b^2}{a^2} $$</p>\n<p>$$ 8=1+\\frac{b^2}{a^2} $$</p>\n<p>$$ \\frac{b^2}{a^2}=7 \\quad \\Rightarrow \\quad b^2=7a^2 $$</p>\n<p>Also, the length of latus rectum of the hyperbola is equal to the length of minor axis of $E$.</p>\n<p>For the hyperbola, length of latus rectum is</p>\n<p>$$ \\frac{2b^2}{a} $$</p>\n<p>So,</p>\n<p>$$ \\frac{2b^2}{a}=2\\sqrt{2} $$</p>\n<p>$$ \\frac{b^2}{a}=\\sqrt{2} $$</p>\n<p>Using $b^2=7a^2$,</p>\n<p>$$ \\frac{7a^2}{a}=\\sqrt{2} $$</p>\n<p>$$ 7a=\\sqrt{2} $$</p>\n<p>$$ a=\\frac{\\sqrt{2}}{7} $$</p>\n<p>Now for the hyperbola,</p>\n<p>$$ c=ae_H $$</p>\n<p>So,</p>\n<p>$$ c=\\frac{\\sqrt{2}}{7}\\cdot 2\\sqrt{2} =\\frac{4}{7} $$</p>\n<p>Distance between the foci $=2c$,</p>\n<p>$$ 2c=\\frac{8}{7} $$</p>\n<p>Hence, the correct answer is</p>\n<p>$$ \\boxed{\\frac{8}{7}} $$</p>\n<p>So, <strong>Option D</strong> is correct.</p>"
              },
              "hi": {
                "direction": null,
                "comprehension": null,
                "content": "<p>एक दीर्घवृत्त E , जिसका केन्द्र मूल बिंदु O पर है, की उत्केन्द्रता $\\frac{\\sqrt{3}}{2}$ है और इसकी नियताएँ $x= \\pm \\frac{4 \\sqrt{6}}{3}$ हैं। माना $\\mathrm{H}: \\frac{x^2}{\\mathrm{a}^2}-\\frac{y^2}{\\mathrm{~b}^2}=1$ एक अतिपरवलय है, जिसकी उत्केन्द्रता, E के अर्ध-दीर्घ अक्ष की लंबाई के बराबर है और जिसकी नाभिलंब जीवा की लंबाई, E के लघु अक्ष की लंबाई के बराबर है। तो H की नाभियों के बीच की दूरी है :</p>\n",
                "options": [
                  {
                    "identifier": "A",
                    "content": "<p>$\\frac{4 \\sqrt{2}}{\\sqrt{7}}$</p>\n"
                  },
                  {
                    "identifier": "B",
                    "content": "<p>$\\frac{4 \\sqrt{2}}{7}$</p>"
                  },
                  {
                    "identifier": "C",
                    "content": "<p>$\\frac{4}{\\sqrt{7}}$</p>"
                  },
                  {
                    "identifier": "D",
                    "content": "<p>$\\frac{8}{7}$</p>\n"
                  }
                ],
                "explanation": "<p>दीर्घवृत्त $E$ के लिए, माना कि इसका समीकरण है</p>\n<p>$$ \\frac{x^2}{A^2}+\\frac{y^2}{B^2}=1, \\quad A>B $$</p>\n<p>चूंकि इसका दीर्घ अक्ष $x$-अक्ष के अनुदिश है क्योंकि इसकी नियताएं $x=\\text{constant}$ के रूप की हैं।</p>\n<p>दी गई उत्केंद्रता,</p>\n<p>$$ e=\\frac{\\sqrt{3}}{2} $$</p>\n<p>$x$-अक्ष के अनुदिश दीर्घ अक्ष वाले दीर्घवृत्त के लिए, नियताएं होती हैं</p>\n<p>$$ x=\\pm \\frac{A}{e} $$</p>\n<p>हमें दिया गया है कि</p>\n<p>$$ x=\\pm \\frac{4\\sqrt{6}}{3} $$</p>\n<p>इसलिए,</p>\n<p>$$ \\frac{A}{e}=\\frac{4\\sqrt{6}}{3} $$</p>\n<p>$e=\\frac{\\sqrt{3}}{2}$ रखने पर,</p>\n<p>$$ A=\\frac{\\sqrt{3}}{2}\\cdot \\frac{4\\sqrt{6}}{3} $$</p>\n<p>$$ A=\\frac{4\\sqrt{18}}{6} =\\frac{4\\cdot 3\\sqrt{2}}{6} =2\\sqrt{2} $$</p>\n<p>इस प्रकार दीर्घवृत्त $E$ का अर्ध-दीर्घ अक्ष है</p>\n<p>$$ A=2\\sqrt{2} $$</p>\n<p>अब दीर्घवृत्त के लिए,</p>\n<p>$$ B^2=A^2(1-e^2) $$</p>\n<p>चूंकि</p>\n<p>$$ A^2=(2\\sqrt{2})^2=8 $$</p>\n<p>और</p>\n<p>$$ e^2=\\frac{3}{4} $$</p>\n<p>हमें प्राप्त होता है</p>\n<p>$$ B^2=8\\left(1-\\frac{3}{4}\\right)=8\\cdot \\frac{1}{4}=2 $$</p>\n<p>इसलिए</p>\n<p>$$ B=\\sqrt{2} $$</p>\n<p>इसलिए $E$ के लघु अक्ष की लंबाई है</p>\n<p>$$ 2B=2\\sqrt{2} $$</p>\n<p>अब अतिपरवलय पर विचार करें</p>\n<p>$$ H:\\frac{x^2}{a^2}-\\frac{y^2}{b^2}=1 $$</p>\n<p>इसकी उत्केंद्रता $E$ के अर्ध-दीर्घ अक्ष की लंबाई के बराबर है, इसलिए</p>\n<p>$$ e_H=2\\sqrt{2} $$</p>\n<p>अतिपरवलय के लिए,</p>\n<p>$$ e_H^2=1+\\frac{b^2}{a^2} $$</p>\n<p>इस प्रकार,</p>\n<p>$$ (2\\sqrt{2})^2=1+\\frac{b^2}{a^2} $$</p>\n<p>$$ 8=1+\\frac{b^2}{a^2} $$</p>\n<p>$$ \\frac{b^2}{a^2}=7 \\quad \\Rightarrow \\quad b^2=7a^2 $$</p>\n<p>साथ ही, अतिपरवलय के नाभिलंब की लंबाई $E$ के लघु अक्ष की लंबाई के बराबर है।</p>\n<p>अतिपरवलय के लिए, नाभिलंब की लंबाई है</p>\n<p>$$ \\frac{2b^2}{a} $$</p>\n<p>इसलिए,</p>\n<p>$$ \\frac{2b^2}{a}=2\\sqrt{2} $$</p>\n<p>$$ \\frac{b^2}{a}=\\sqrt{2} $$</p>\n<p>$b^2=7a^2$ का उपयोग करने पर,</p>\n<p>$$ \\frac{7a^2}{a}=\\sqrt{2} $$</p>\n<p>$$ 7a=\\sqrt{2} $$</p>\n<p>$$ a=\\frac{\\sqrt{2}}{7} $$</p>\n<p>अब अतिपरवलय के लिए,</p>\n<p>$$ c=ae_H $$</p>\n<p>इसलिए,</p>\n<p>$$ c=\\frac{\\sqrt{2}}{7}\\cdot 2\\sqrt{2} =\\frac{4}{7} $$</p>\n<p>नाभियों के बीच की दूरी $=2c$,</p>\n<p>$$ 2c=\\frac{8}{7} $$</p>\n<p>अत:, सही उत्तर है</p>\n<p>$$ \\boxed{\\frac{8}{7}} $$</p>\n<p>इसलिए, <strong>विकल्प D</strong> सही है।</p>"
              }
            },
            "section": [
              "chapter",
              "paper"
            ],
            "subject": "mathematics",
            "timeAllotted": 144000,
            "topic": "question-based-on-basic-definition-and-parametric-representation",
            "type": "mcq",
            "year": 2026,
            "isOutOfSyllabus": false,
            "isBonus": false,
            "tags": [],
            "yearKey": "jee-main-2026-online-6th-april-evening-shift",
            "bookmark": {
              "en": {
                "title": "JEE Main 2026 (Online) 6th April Evening Shift",
                "subTitle": "Hyperbola • Mathematics",
                "excerpt": "The eccentricity of an ellipse $E$ with centre at the origin $O$ is $\\frac{\\sqrt{3}}{2}$ and its directrices are $x= \\pm \\frac{4 \\sqrt{6}}{3}$. Let $\\mathrm{H}: \\frac{x^2}{\\mathrm{a}^2}-\\frac{y^2}{\\mathrm{~b}^2}=1$ be a hyperbola whose ecce..."
              },
              "hi": {
                "title": "JEE Main 2026 (Online) 6th April Evening Shift",
                "subTitle": "Hyperbola • Mathematics",
                "excerpt": "एक दीर्घवृत्त E , जिसका केन्द्र मूल बिंदु O पर है, की उत्केन्द्रता $\\frac{\\sqrt{3}}{2}$ है और इसकी नियताएँ $x= \\pm \\frac{4 \\sqrt{6}}{3}$ हैं। माना $\\mathrm{H}: \\frac{x^2}{\\mathrm{a}^2}-\\frac{y^2}{\\mathrm{~b}^2}=1$ एक अतिपरवलय है, जिसकी उत्क..."
              }
            },
            "questionId": "mnsik7s0",
            "from": "pq"
          },
          {
            "question_id": "mnsik7r5",
            "chapter": "circle",
            "chapterGroup": "coordinate-geometry",
            "country": "in",
            "difficulty": "medium",
            "exam": "jee-main",
            "examGroup": "jee",
            "languages": [
              "en",
              "hi"
            ],
            "marks": 4,
            "negMarks": 1,
            "paperId": "jee-main-2026-online-6th-april-evening-shift",
            "paperTitle": "JEE Main 2026 (Online) 6th April Evening Shift",
            "permalink": "plet-c-be-a-circle-having-centre-in-the-first-quadrant-and-jee-main-mathematics-trigonometric-functions-and-equations-qbeshywrd0cxhuxb",
            "question": {
              "en": {
                "comprehension": null,
                "direction": null,
                "content": "<p>Let C be a circle having centre in the first quadrant and touching the $x$-axis at a distance of 3 units from the origin. If the circle $C$ has an intercept of length $6 \\sqrt{3}$ on $y$-axis, then the length of the chord of the circle C on the line $x-y=3$ is :</p>\n",
                "options": [
                  {
                    "identifier": "A",
                    "content": "<p>${ }8$</p>\n"
                  },
                  {
                    "identifier": "B",
                    "content": "<p>${ }6$</p>\n"
                  },
                  {
                    "identifier": "C",
                    "content": "<p>$6 \\sqrt{2}$</p>\n"
                  },
                  {
                    "identifier": "D",
                    "content": "<p>$$ 8 \\sqrt{2} $$</p>"
                  }
                ],
                "explanation": "<p>Since the circle touches the $x$-axis at a point which is $3$ units from the origin, the point of contact is $(3,0)$.</p>\n<p>The centre lies in the first quadrant and the radius is perpendicular to the tangent at the point of contact. So, the centre must be of the form $(3,r)$, where $r$ is the radius.</p>\n<p>The circle has an intercept of length $6\\sqrt{3}$ on the $y$-axis. This means the chord cut by the line $x=0$ has length $6\\sqrt{3}$.</p>\n<p>For a circle of radius $r$, if the distance of a chord from the centre is $d$, then chord length is $2\\sqrt{r^2-d^2}$.</p>\n<p>Here, the distance from centre $(3,r)$ to the $y$-axis $(x=0)$ is $d=3$. So the intercept on the $y$-axis is</p>\n<p>$$2\\sqrt{r^2-3^2}=6\\sqrt{3}$$</p>\n<p>So,</p>\n<p>$$\\sqrt{r^2-9}=3\\sqrt{3}\\ \\Rightarrow\\ r^2-9=27\\ \\Rightarrow\\ r^2=36\\ \\Rightarrow\\ r=6$$</p>\n<p>Hence, centre of the circle is $(3,6)$ and radius is $6$ units.</p>\n<p><img src=\"https://app-content.cdn.examgoal.net/fly/@width/image/6y3zli1moyqn24g/4c60d1ec-e3dd-4192-b5ac-d3d49114ef10/6d61af10-4bdd-11f1-bd92-c3ee2c996626/file-6y3zli1moyqn24h.png?format=png\" data-orsrc=\"https://app-content.cdn.examgoal.net/image/6y3zli1moyqn24g/4c60d1ec-e3dd-4192-b5ac-d3d49114ef10/6d61af10-4bdd-11f1-bd92-c3ee2c996626/file-6y3zli1moyqn24h.png\" loading=\"lazy\" style=\"max-width:100%;height:auto;display:block;margin:0 auto;max-height:40vh;vertical-align:baseline\" alt=\"JEE Main 2026 (Online) 6th April Evening Shift Mathematics - Circle Question 10 English Explanation\"></p>\n<p>Now we need the length of the chord cut by the line $x-y=3$.</p>\n<p>First find the perpendicular distance $p$ from the centre $(3,6)$ to the line $x-y-3=0$:</p>\n<p>$$p=\\frac{|1\\cdot 3+(-1)\\cdot 6-3|}{\\sqrt{1^2+(-1)^2}}=\\frac{|3-6-3|}{\\sqrt{2}}=\\frac{6}{\\sqrt{2}}$$</p>\n<p>Now chord length on this line is</p>\n<p>$P Q=2 \\sqrt{6^2-p^2} \\quad \\therefore p=\\frac{6}{\\sqrt{2}}$</p>\n<p>$$\\begin{aligned}  &amp; \\mathrm{p}=\\frac{|3-6-3|}{\\sqrt{2}} \\\\ &amp; \\mathrm{PQ}=2 \\sqrt{36-\\frac{36}{2}} \\\\ &amp; =2 \\times \\frac{6}{\\sqrt{2}}=6 \\sqrt{2} \\end{aligned}$$</p>"
              },
              "hi": {
                "direction": null,
                "comprehension": null,
                "content": "<p>माना एक वृत्त C का केन्द्र प्रथम चतुर्थांश में है और यह $x$-अक्ष को मूलबिंदु से 3 इकाई की दूरी पर स्पर्श करता है। यदि वृत्त C के $y$-अक्ष पर अंत:खंड की लंबाई $6 \\sqrt{3}$ है, तो रेखा $x-y=3$ पर वृत्त C की जीवा की लंबाई है :</p>\n",
                "options": [
                  {
                    "identifier": "A",
                    "content": "<p>8</p>\n"
                  },
                  {
                    "identifier": "B",
                    "content": "<p>6</p>\n"
                  },
                  {
                    "identifier": "C",
                    "content": "<p>$6 \\sqrt{2}$</p>"
                  },
                  {
                    "identifier": "D",
                    "content": "<p>$8 \\sqrt{2}$</p>"
                  }
                ],
                "explanation": "<p>चूँकि वृत्त $x$-अक्ष को मूल बिंदु से $3$ इकाई की दूरी पर स्थित एक बिंदु पर स्पर्श करता है, इसलिए स्पर्श बिंदु $(3,0)$ है।</p>\n<p>केंद्र प्रथम चतुर्थांश में स्थित है और त्रिज्या स्पर्श बिंदु पर स्पर्श रेखा के लंबवत होती है। इसलिए, केंद्र $(3,r)$ के रूप का होना चाहिए, जहाँ $r$ त्रिज्या है।</p>\n<p>वृत्त $y$-अक्ष पर $6\\sqrt{3}$ लंबाई का अंतःखंड बनाता है। इसका अर्थ है कि रेखा $x=0$ द्वारा काटी गई जीवा (chord) की लंबाई $6\\sqrt{3}$ है।</p>\n<p>$r$ त्रिज्या वाले वृत्त के लिए, यदि केंद्र से जीवा की दूरी $d$ है, तो जीवा की लंबाई $2\\sqrt{r^2-d^2}$ होती है।</p>\n<p>यहाँ, केंद्र $(3,r)$ से $y$-अक्ष $(x=0)$ की दूरी $d=3$ है। इसलिए $y$-अक्ष पर अंतःखंड है</p>\n<p>$$2\\sqrt{r^2-3^2}=6\\sqrt{3}$$</p>\n<p>अतः,</p>\n<p>$$\\sqrt{r^2-9}=3\\sqrt{3}\\ \\Rightarrow\\ r^2-9=27\\ \\Rightarrow\\ r^2=36\\ \\Rightarrow\\ r=6$$</p>\n<p>इसलिए, वृत्त का केंद्र $(3,6)$ है और त्रिज्या $6$ इकाई है।</p>\n<p><img src=\"https://app-content.cdn.examgoal.net/fly/@width/image/6y3zli1moyqn24g/4c60d1ec-e3dd-4192-b5ac-d3d49114ef10/6d61af10-4bdd-11f1-bd92-c3ee2c996626/file-6y3zli1moyqn24h.png?format=png\" data-orsrc=\"https://app-content.cdn.examgoal.net/image/6y3zli1moyqn24g/4c60d1ec-e3dd-4192-b5ac-d3d49114ef10/6d61af10-4bdd-11f1-bd92-c3ee2c996626/file-6y3zli1moyqn24h.png\" loading=\"lazy\" style=\"max-width:100%;height:auto;display:block;margin:0 auto;max-height:40vh;vertical-align:baseline\" alt=\"JEE Main 2026 (Online) 6th April Evening Shift Mathematics - Circle Question 10 Hindi Explanation\"></p>\n<p>अब हमें रेखा $x-y=3$ द्वारा काटी गई जीवा की लंबाई ज्ञात करनी है।</p>\n<p>सबसे पहले केंद्र $(3,6)$ से रेखा $x-y-3=0$ की लंबवत दूरी $p$ ज्ञात करते हैं:</p>\n<p>$$p=\\frac{|1\\cdot 3+(-1)\\cdot 6-3|}{\\sqrt{1^2+(-1)^2}}=\\frac{|3-6-3|}{\\sqrt{2}}=\\frac{6}{\\sqrt{2}}$$</p>\n<p>अब इस रेखा पर जीवा की लंबाई है</p>\n<p>$P Q=2 \\sqrt{6^2-p^2} \\quad \\therefore p=\\frac{6}{\\sqrt{2}}$</p>\n<p>$$\\begin{aligned}  &amp; \\mathrm{p}=\\frac{|3-6-3|}{\\sqrt{2}} \\\\ &amp; \\mathrm{PQ}=2 \\sqrt{36-\\frac{36}{2}} \\\\ &amp; =2 \\times \\frac{6}{\\sqrt{2}}=6 \\sqrt{2} \\end{aligned}$$</p>"
              }
            },
            "section": [
              "chapter",
              "paper"
            ],
            "subject": "mathematics",
            "timeAllotted": 144000,
            "topic": "intercepts-of-a-circle",
            "type": "mcq",
            "year": 2026,
            "isOutOfSyllabus": false,
            "isBonus": false,
            "tags": [],
            "yearKey": "jee-main-2026-online-6th-april-evening-shift",
            "bookmark": {
              "en": {
                "title": "JEE Main 2026 (Online) 6th April Evening Shift",
                "subTitle": "Circle • Mathematics",
                "excerpt": "Let C be a circle having centre in the first quadrant and touching the $x$-axis at a distance of 3 units from the origin. If the circle $C$ has an intercept of length $6 \\sqrt{3}$ on $y$-axis, then the length of the chord of the circle C on..."
              },
              "hi": {
                "title": "JEE Main 2026 (Online) 6th April Evening Shift",
                "subTitle": "Circle • Mathematics",
                "excerpt": "माना एक वृत्त C का केन्द्र प्रथम चतुर्थांश में है और यह $x$-अक्ष को मूलबिंदु से 3 इकाई की दूरी पर स्पर्श करता है। यदि वृत्त C के $y$-अक्ष पर अंत:खंड की लंबाई $6 \\sqrt{3}$ है, तो रेखा $x-y=3$ पर वृत्त C की जीवा की लंबाई है :\n"
              }
            },
            "questionId": "mnsik7r5",
            "from": "pq"
          },
          {
            "question_id": "mnsik7q9",
            "chapter": "probability",
            "chapterGroup": "algebra",
            "country": "in",
            "difficulty": "medium",
            "exam": "jee-main",
            "examGroup": "jee",
            "languages": [
              "en",
              "hi"
            ],
            "marks": 4,
            "negMarks": 1,
            "paperId": "jee-main-2026-online-6th-april-evening-shift",
            "paperTitle": "JEE Main 2026 (Online) 6th April Evening Shift",
            "permalink": "pa-bag-contains-6-blue-and-6-green-balls-pairs-of-balls-a-jee-main-mathematics-trigonometric-functions-and-equations-pu2np0lej8qdwcbc",
            "question": {
              "en": {
                "comprehension": null,
                "direction": null,
                "content": "<p>A bag contains 6 blue and 6 green balls. Pairs of balls are drawn without replacement until the bag is empty. The probability that each drawn pair consists of one blue and one green ball is :</p>\n",
                "options": [
                  {
                    "identifier": "A",
                    "content": "<p>$\\frac{63}{925}$</p>\n"
                  },
                  {
                    "identifier": "B",
                    "content": "<p>$\\frac{17}{231}$</p>\n"
                  },
                  {
                    "identifier": "C",
                    "content": "<p>$\\frac{16}{231}$</p>\n"
                  },
                  {
                    "identifier": "D",
                    "content": "<p>$\\frac{64}{925}$</p>"
                  }
                ],
                "explanation": "<p>Drawing pairs until the bag is empty splits the 12 balls into 6 pairs; the order in which the pairs come out multiplies the favourable and total counts by the same factor $6!$, so only the split into pairs matters, and all splits are equally likely.</p>\n<p>Number of ways to split 12 distinct balls into 6 unordered pairs:</p>\n<p>$$\\dfrac{12!}{(2!)^6\\, 6!} = 10395$$</p>\n<p>In a favourable split each blue ball is paired with a different green ball, so the 6 blue balls are matched with the 6 green balls in $6! = 720$ ways.</p>\n<p>$$P = \\dfrac{720}{10395} = \\dfrac{16}{231}$$</p>\n<p>Hence, the correct option is (C).</p>"
              },
              "hi": {
                "direction": null,
                "comprehension": null,
                "content": "<p>एक थैले में 6 नीली और 6 हरी गेंद हैं। थैले के खाली होने तक बिना प्रतिस्थापना के गेंदों के जोड़े निकाले जाते हैं। प्रत्येक निकाले गए जोड़े में एक नीली और एक हरी गेंद होने की प्रायिकता है :</p>",
                "options": [
                  {
                    "identifier": "A",
                    "content": "<p>$\\frac{63}{925}$</p>\n"
                  },
                  {
                    "identifier": "B",
                    "content": "<p>$\\frac{17}{231}$</p>\n"
                  },
                  {
                    "identifier": "C",
                    "content": "<p>$\\frac{16}{231}$</p>\n"
                  },
                  {
                    "identifier": "D",
                    "content": "<p>$\\frac{64}{925}$</p>"
                  }
                ],
                "explanation": "<p>थैला खाली होने तक जोड़े निकालने से 12 गेंदें 6 जोड़ों में बँट जाती हैं; जोड़ों के निकलने का क्रम अनुकूल और कुल दोनों गणनाओं को समान गुणक $6!$ से गुणा करता है, अतः केवल जोड़ों में विभाजन महत्वपूर्ण है और सभी विभाजन समप्रायिक हैं।</p>\n<p>12 भिन्न गेंदों को 6 अक्रमित जोड़ों में बाँटने के तरीके :</p>\n<p>$$\\dfrac{12!}{(2!)^6\\, 6!} = 10395$$</p>\n<p>एक अनुकूल विभाजन में प्रत्येक नीली गेंद का युग्म किसी भिन्न हरी गेंद के साथ बनता है, अतः 6 नीली गेंदों का मिलान 6 हरी गेंदों से $6! = 720$ प्रकार से होता है।</p>\n<p>$$P = \\dfrac{720}{10395} = \\dfrac{16}{231}$$</p>\n<p>अतः, सही विकल्प (C) है।</p>"
              }
            },
            "section": [
              "chapter",
              "paper"
            ],
            "subject": "mathematics",
            "timeAllotted": 144000,
            "topic": "permutation-and-combination-based-problem",
            "type": "mcq",
            "year": 2026,
            "isOutOfSyllabus": false,
            "isBonus": false,
            "tags": [],
            "yearKey": "jee-main-2026-online-6th-april-evening-shift",
            "bookmark": {
              "en": {
                "title": "JEE Main 2026 (Online) 6th April Evening Shift",
                "subTitle": "Probability • Mathematics",
                "excerpt": "A bag contains 6 blue and 6 green balls. Pairs of balls are drawn without replacement until the bag is empty. The probability that each drawn pair consists of one blue and one green ball is :\n"
              },
              "hi": {
                "title": "JEE Main 2026 (Online) 6th April Evening Shift",
                "subTitle": "Probability • Mathematics",
                "excerpt": "एक थैले में 6 नीली और 6 हरी गेंद हैं। थैले के खाली होने तक बिना प्रतिस्थापना के गेंदों के जोड़े निकाले जाते हैं। प्रत्येक निकाले गए जोड़े में एक नीली और एक हरी गेंद होने की प्रायिकता है :"
              }
            },
            "questionId": "mnsik7q9",
            "from": "pq"
          },
          {
            "question_id": "mnsik7pe",
            "chapter": "statistics",
            "chapterGroup": "algebra",
            "country": "in",
            "difficulty": "medium",
            "exam": "jee-main",
            "examGroup": "jee",
            "languages": [
              "en",
              "hi"
            ],
            "marks": 4,
            "negMarks": 1,
            "paperId": "jee-main-2026-online-6th-april-evening-shift",
            "paperTitle": "JEE Main 2026 (Online) 6th April Evening Shift",
            "permalink": "plet-the-mean-and-the-variance-of-seven-observations-24-jee-main-mathematics-trigonometric-functions-and-equations-jajybzgcjjnrsclz",
            "question": {
              "en": {
                "comprehension": null,
                "direction": null,
                "content": "<p>Let the mean and the variance of seven observations $2,4, \\alpha, 8, \\beta, 12,14, \\alpha<\\beta$, be 8 and 16 respectively. Then the quadratic equation whose roots are $3 \\alpha+2$ and $2 \\beta+1$ is :</p>\n",
                "options": [
                  {
                    "identifier": "A",
                    "content": "<p>$x^2-35 x+306=0$</p>\n"
                  },
                  {
                    "identifier": "B",
                    "content": "<p>$x^2-41 x+420=0$</p>\n"
                  },
                  {
                    "identifier": "C",
                    "content": "<p>$x^2-45 x+506=0$</p>\n"
                  },
                  {
                    "identifier": "D",
                    "content": "<p>$x^2-37 x+342=0$</p>"
                  }
                ],
                "explanation": "<p>To find the required quadratic equation, we must first find the values of $\\alpha$ and $\\beta$. </p>\n<p>Given that there are 7 observations: $2, 4, \\alpha, 8, \\beta, 12, 14$. Let $n = 7$.</p>\n<p>The mean of these observations ($\\bar{x}$) is $8$. </p>\n<p>According to the formula for the mean:</p>\n<p>$$ \\bar{x} = \\frac{\\sum x_i}{n} $$</p>\n<p>Substituting the given values:</p>\n<p>$$ 8 = \\frac{2 + 4 + \\alpha + 8 + \\beta + 12 + 14}{7} $$</p>\n<p>$$ 56 = 40 + \\alpha + \\beta $$</p>\n<p>$$ \\alpha + \\beta = 16 \\quad \\text{--- (1)} $$</p>\n<p>Next, the variance ($\\sigma^2$) is given as $16$. The formula for variance is:</p>\n<p>$$ \\sigma^2 = \\frac{\\sum x_i^2}{n} - (\\bar{x})^2 $$</p>\n<p>Substituting the known values:</p>\n<p>$$ 16 = \\frac{2^2 + 4^2 + \\alpha^2 + 8^2 + \\beta^2 + 12^2 + 14^2}{7} - (8)^2 $$</p>\n<p>$$ 16 = \\frac{4 + 16 + \\alpha^2 + 64 + \\beta^2 + 144 + 196}{7} - 64 $$</p>\n<p>$$ 16 + 64 = \\frac{424 + \\alpha^2 + \\beta^2}{7} $$</p>\n<p>$$ 80 \\times 7 = 424 + \\alpha^2 + \\beta^2 $$</p>\n<p>$$ 560 = 424 + \\alpha^2 + \\beta^2 $$</p>\n<p>$$ \\alpha^2 + \\beta^2 = 136 \\quad \\text{--- (2)} $$</p>\n<p>Now, using the algebraic identity $(\\alpha + \\beta)^2 = \\alpha^2 + \\beta^2 + 2\\alpha \\beta $, we can find the product $\\alpha \\beta$:</p>\n<p>$$ (16)^2 = 136 + 2\\alpha \\beta $$</p>\n<p>$$ 256 = 136 + 2\\alpha \\beta $$</p>\n<p>$$ 2\\alpha \\beta = 120 $$</p>\n<p>$$ \\alpha \\beta = 60 $$</p>\n<p>The numbers $\\alpha$ and $\\beta$ are the roots of the quadratic equation $t^2 - (\\alpha + \\beta)t + \\alpha \\beta = 0$:</p>\n<p>$$ t^2 - 16t + 60 = 0 $$</p>\n<p>$$ t^2 - 10t - 6t + 60 = 0 $$</p>\n<p>$$ t(t - 10) - 6(t - 10) = 0 $$</p>\n<p>$$ (t - 6)(t - 10) = 0 $$</p>\n<p>Thus, the values are $6$ and $10$. Since we are given that $\\alpha < \\beta$, we have:</p>\n<p>$$ \\alpha = 6 $$</p>\n<p>$$ \\beta = 10 $$</p>\n<p>We are asked to find the quadratic equation whose roots are $3\\alpha + 2$ and $2\\beta + 1$. Let's evaluate these roots:</p>\n<p>$$ \\text{First root} = 3(6) + 2 = 18 + 2 = 20 $$</p>\n<p>$$ \\text{Second root} = 2(10) + 1 = 20 + 1 = 21 $$</p>\n<p>Now, let's find the sum and the product of the roots for our new quadratic equation:</p>\n<p>$$ \\text{Sum of roots} = 20 + 21 = 41 $$</p>\n<p>$$ \\text{Product of roots} = 20 \\times 21 = 420 $$</p>\n<p>The standard form of a quadratic equation is $x^2 - (\\text{Sum of roots})x + (\\text{Product of roots}) = 0$.</p>\n<p>Substituting the values:</p>\n<p>$$ x^2 - 41x + 420 = 0 $$</p>\n<p>Hence, the correct option is Option B.</p>"
              },
              "hi": {
                "direction": null,
                "comprehension": null,
                "content": "<p>माना सात प्रेक्षणों $2,4, \\alpha, 8, \\beta, 12,14, \\alpha<\\beta$, के माध्य और प्रसरण क्रमशः 8 और 16 हैं। तो $3 \\alpha+2$ और $2 \\beta+1$ मूलों की द्विघातीय समीकरण है :</p>\n\n\n\n",
                "options": [
                  {
                    "identifier": "A",
                    "content": "<p>$x^2-35 x+306=0$</p>"
                  },
                  {
                    "identifier": "B",
                    "content": "<p>$x^2-41 x+420=0$</p>"
                  },
                  {
                    "identifier": "C",
                    "content": "<p>$x^2-45 x+506=0$</p>"
                  },
                  {
                    "identifier": "D",
                    "content": "<p>$x^2-37 x+342=0$</p>"
                  }
                ],
                "explanation": "<p>आवश्यक द्विघात समीकरण ज्ञात करने के लिए, हमें सबसे पहले $\\alpha$ और $\\beta$ के मान ज्ञात करने होंगे। </p> <p>दिया गया है कि 7 प्रेक्षण हैं: $2, 4, \\alpha, 8, \\beta, 12, 14$। माना $n = 7$ है।</p> <p>इन प्रेक्षणों का माध्य ($\\bar{x}$) $8$ है। </p> <p>माध्य के सूत्र के अनुसार:</p> <p>$$ \\bar{x} = \\frac{\\sum x_i}{n} $$</p> <p>दिए गए मानों को प्रतिस्थापित करने पर:</p> <p>$$ 8 = \\frac{2 + 4 + \\alpha + 8 + \\beta + 12 + 14}{7} $$</p> <p>$$ 56 = 40 + \\alpha + \\beta $$</p> <p>$$ \\alpha + \\beta = 16 \\quad \\text{--- (1)} $$</p> <p>इसके बाद, प्रसरण ($\\sigma^2$) $16$ दिया गया है। प्रसरण का सूत्र है:</p> <p>$$ \\sigma^2 = \\frac{\\sum x_i^2}{n} - (\\bar{x})^2 $$</p> <p>ज्ञात मानों को प्रतिस्थापित करने पर:</p> <p>$$ 16 = \\frac{2^2 + 4^2 + \\alpha^2 + 8^2 + \\beta^2 + 12^2 + 14^2}{7} - (8)^2 $$</p> <p>$$ 16 = \\frac{4 + 16 + \\alpha^2 + 64 + \\beta^2 + 144 + 196}{7} - 64 $$</p> <p>$$ 16 + 64 = \\frac{424 + \\alpha^2 + \\beta^2}{7} $$</p> <p>$$ 80 \\times 7 = 424 + \\alpha^2 + \\beta^2 $$</p> <p>$$ 560 = 424 + \\alpha^2 + \\beta^2 $$</p> <p>$$ \\alpha^2 + \\beta^2 = 136 \\quad \\text{--- (2)} $$</p> <p>अब, बीजगणितीय सर्वसमिका $(\\alpha + \\beta)^2 = \\alpha^2 + \\beta^2 + 2\\alpha \\beta $ का उपयोग करके, हम गुणनफल $\\alpha \\beta$ ज्ञात कर सकते हैं:</p> <p>$$ (16)^2 = 136 + 2\\alpha \\beta $$</p> <p>$$ 256 = 136 + 2\\alpha \\beta $$</p> <p>$$ 2\\alpha \\beta = 120 $$</p> <p>$$ \\alpha \\beta = 60 $$</p> <p>संख्याएँ $\\alpha$ और $\\beta$ द्विघात समीकरण $t^2 - (\\alpha + \\beta)t + \\alpha \\beta = 0$ के मूल हैं:</p> <p>$$ t^2 - 16t + 60 = 0 $$</p> <p>$$ t^2 - 10t - 6t + 60 = 0 $$</p> <p>$$ t(t - 10) - 6(t - 10) = 0 $$</p> <p>$$ (t - 6)(t - 10) = 0 $$</p> <p>इस प्रकार, मान $6$ और $10$ हैं। चूँकि हमें दिया गया है कि $\\alpha < \\beta$, इसलिए:</p> <p>$$ \\alpha = 6 $$</p> <p>$$ \\beta = 10 $$</p> <p>हमें वह द्विघात समीकरण ज्ञात करने के लिए कहा गया है जिसके मूल $3\\alpha + 2$ और $2\\beta + 1$ हैं। आइए इन मूलों का मान ज्ञात करते हैं:</p> <p>$$ \\text{पहला मूल} = 3(6) + 2 = 18 + 2 = 20 $$</p> <p>$$ \\text{दूसरा मूल} = 2(10) + 1 = 20 + 1 = 21 $$</p> <p>अब, आइए हमारे नए द्विघात समीकरण के लिए मूलों का योग और गुणनफल ज्ञात करते हैं:</p> <p>$$ \\text{मूलों का योग} = 20 + 21 = 41 $$</p> <p>$$ \\text{मूलों का गुणनफल} = 20 \\times 21 = 420 $$</p> <p>द्विघात समीकरण का मानक रूप $x^2 - (\\text{मूलों का योग})x + (\\text{मूलों का गुणनफल}) = 0$ होता है।</p> <p>मानों को प्रतिस्थापित करने पर:</p> <p>$$ x^2 - 41x + 420 = 0 $$</p> <p>अतः, सही विकल्प B है।</p>"
              }
            },
            "section": [
              "chapter",
              "paper"
            ],
            "subject": "mathematics",
            "timeAllotted": 144000,
            "topic": "calculation-of-standard-deviation-variance-and-mean-deviation-of-grouped-and-ungrouped-data",
            "type": "mcq",
            "year": 2026,
            "isOutOfSyllabus": false,
            "isBonus": false,
            "tags": [],
            "yearKey": "jee-main-2026-online-6th-april-evening-shift",
            "bookmark": {
              "en": {
                "title": "JEE Main 2026 (Online) 6th April Evening Shift",
                "subTitle": "Statistics • Mathematics",
                "excerpt": "Let the mean and the variance of seven observations $2,4, \\alpha, 8, \\beta, 12,14, \\alpha<\\beta$, be 8 and 16 respectively. Then the quadratic equation whose roots are $3 \\alpha+2$ and $2 \\beta+1$ is :\n"
              },
              "hi": {
                "title": "JEE Main 2026 (Online) 6th April Evening Shift",
                "subTitle": "Statistics • Mathematics",
                "excerpt": "माना सात प्रेक्षणों $2,4, \\alpha, 8, \\beta, 12,14, \\alpha<\\beta$, के माध्य और प्रसरण क्रमशः 8 और 16 हैं। तो $3 \\alpha+2$ और $2 \\beta+1$ मूलों की द्विघातीय समीकरण है :\n\n\n\n"
              }
            },
            "questionId": "mnsik7pe",
            "from": "pq"
          },
          {
            "question_id": "mnsik7og",
            "chapter": "permutations-and-combinations",
            "chapterGroup": "algebra",
            "country": "in",
            "difficulty": "medium",
            "exam": "jee-main",
            "examGroup": "jee",
            "languages": [
              "en",
              "hi"
            ],
            "marks": 4,
            "negMarks": 1,
            "paperId": "jee-main-2026-online-6th-april-evening-shift",
            "paperTitle": "JEE Main 2026 (Online) 6th April Evening Shift",
            "permalink": "pa-building-has-ground-floor-and-10-more-floors-nine-pers-jee-main-mathematics-trigonometric-functions-and-equations-ei9nprf5pw5vvq0f",
            "question": {
              "en": {
                "comprehension": null,
                "direction": null,
                "content": "<p>A building has ground floor and 10 more floors. Nine persons enter in a lift at the ground floor. The lift goes up to the $10^{\\text {th }}$ floor. The number of ways, in which any 4 persons exit at a floor and the remaining 5 persons exit at a different floor, if the lift does not stop at the first and the second floors, is equal to :</p>\n",
                "options": [
                  {
                    "identifier": "A",
                    "content": "<p>2184</p>\n"
                  },
                  {
                    "identifier": "B",
                    "content": "<p>3064</p>\n"
                  },
                  {
                    "identifier": "C",
                    "content": "<p>7056</p>\n"
                  },
                  {
                    "identifier": "D",
                    "content": "<p>11340</p>"
                  }
                ],
                "explanation": "<p>First, decide which $4$ out of the $9$ persons will get down together. The remaining $5$ persons are then fixed automatically.</p>\n<p>Number of ways to form the two groups of sizes $4$ and $5$ is $$\\frac{9!}{4!5!}=126$$</p>\n<p>Now, the lift does not stop at the $1^{\\text{st}}$ and $2^{\\text{nd}}$ floors. So people can get down only on floors $3$ to $10$, i.e., $8$ possible floors.</p>\n<p>Choose any $2$ different floors out of these $8$ floors for the two groups to exit: $${ }^8 \\mathrm{C}_2=28$$</p>\n<p>After choosing the two floors, we must decide which floor is for the group of $4$ and which floor is for the group of $5$. This can be done in $2$ ways.</p>\n<p>So, total number of ways is $$126 \\times 28 \\times 2=7056$$</p>"
              },
              "hi": {
                "direction": null,
                "comprehension": null,
                "content": "<p>एक भवन में भूतल तथा 10 और मंजिलें हैं। भूतल पर 9 व्यक्ति एक लिफ्ट में प्रवेश करते हैं। लिफ्ट 10 वीं मंजिल तक जाती है। यदि लिफ्ट पहली और दूसरी मंजिलों पर नहीं रुकती है, तो उन तरीकों, जिनमें कोई 4 व्यक्ति किसी एक मंजिल पर उतरते हैं और शेष 5 व्यक्ति एक भिन्न मंजिल पर उतरते हैं, की संख्या है :</p>\n\n",
                "options": [
                  {
                    "identifier": "A",
                    "content": "<p>2184</p>"
                  },
                  {
                    "identifier": "B",
                    "content": "<p>3064</p>"
                  },
                  {
                    "identifier": "C",
                    "content": "<p>7056</p>"
                  },
                  {
                    "identifier": "D",
                    "content": "<p>11340</p>"
                  }
                ],
                "explanation": "<p>सबसे पहले, यह तय करें कि $9$ व्यक्तियों में से कौन से $4$ व्यक्ति एक साथ उतरेंगे। शेष $5$ व्यक्ति स्वतः ही निश्चित हो जाते हैं।</p>\n<p>$4$ और $5$ आकार के दो समूह बनाने के तरीकों की संख्या $$\\frac{9!}{4!5!}=126$$ है।</p>\n<p>अब, लिफ्ट $1^{\\text{st}}$ और $2^{\\text{nd}}$ मंजिलों पर नहीं रुकती है। अतः लोग केवल $3$ से $10$ तक की मंजिलों पर उतर सकते हैं, अर्थात कुल $8$ संभावित मंजिलें हैं।</p>\n<p>दोनों समूहों के उतरने के लिए इन $8$ मंजिलों में से किन्हीं $2$ अलग-अलग मंजिलों का चयन करें: $${ }^8 \\mathrm{C}_2=28$$</p>\n<p>दो मंजिलों का चयन करने के बाद, हमें यह तय करना होगा कि कौन सी मंजिल $4$ के समूह के लिए है और कौन सी मंजिल $5$ के समूह के लिए है। यह $2$ तरीकों से किया जा सकता है।</p>\n<p>अतः, तरीकों की कुल संख्या $$126 \\times 28 \\times 2=7056$$ है।</p>"
              }
            },
            "section": [
              "chapter",
              "paper"
            ],
            "subject": "mathematics",
            "timeAllotted": 144000,
            "topic": "conditional-combinations",
            "type": "mcq",
            "year": 2026,
            "isOutOfSyllabus": false,
            "isBonus": false,
            "tags": [],
            "yearKey": "jee-main-2026-online-6th-april-evening-shift",
            "bookmark": {
              "en": {
                "title": "JEE Main 2026 (Online) 6th April Evening Shift",
                "subTitle": "Permutations and Combinations • Mathematics",
                "excerpt": "A building has ground floor and 10 more floors. Nine persons enter in a lift at the ground floor. The lift goes up to the $10^{\\text {th }}$ floor. The number of ways, in which any 4 persons exit at a floor and the remaining 5 persons exit ..."
              },
              "hi": {
                "title": "JEE Main 2026 (Online) 6th April Evening Shift",
                "subTitle": "Permutations and Combinations • Mathematics",
                "excerpt": "एक भवन में भूतल तथा 10 और मंजिलें हैं। भूतल पर 9 व्यक्ति एक लिफ्ट में प्रवेश करते हैं। लिफ्ट 10 वीं मंजिल तक जाती है। यदि लिफ्ट पहली और दूसरी मंजिलों पर नहीं रुकती है, तो उन तरीकों, जिनमें कोई 4 व्यक्ति किसी एक मंजिल पर उतरते हैं और शेष 5 व..."
              }
            },
            "questionId": "mnsik7og",
            "from": "pq"
          },
          {
            "question_id": "mnsik7n2",
            "chapter": "sequences-and-series",
            "chapterGroup": "algebra",
            "country": "in",
            "difficulty": "medium",
            "exam": "jee-main",
            "examGroup": "jee",
            "languages": [
              "en",
              "hi"
            ],
            "marks": 4,
            "negMarks": 1,
            "paperId": "jee-main-2026-online-6th-april-evening-shift",
            "paperTitle": "JEE Main 2026 (Online) 6th April Evening Shift",
            "permalink": "pthe-sum-1frac12left1222rightfrac13le-jee-main-mathematics-trigonometric-functions-and-equations-x4zjbc69pgzncg3g",
            "question": {
              "en": {
                "comprehension": null,
                "direction": null,
                "content": "<p>The sum $1+\\frac{1}{2}\\left(1^2+2^2\\right)+\\frac{1}{3}\\left(1^2+2^2+3^2\\right)+\\ldots$ upto 10 terms is equal to :</p>\n",
                "options": [
                  {
                    "identifier": "A",
                    "content": "<p>130</p>\n"
                  },
                  {
                    "identifier": "B",
                    "content": "<p>155</p>\n"
                  },
                  {
                    "identifier": "C",
                    "content": "<p>$\\frac{315}{2}$</p>"
                  },
                  {
                    "identifier": "D",
                    "content": "<p>$\\frac{325}{2}$</p>"
                  }
                ],
                "explanation": "<p>The $n$th term is</p>\n<p>$$T_n=\\dfrac{1}{n}\\left(1^2+2^2+\\cdots+n^2\\right)=\\dfrac{1}{n}\\cdot\\dfrac{n(n+1)(2n+1)}{6}=\\dfrac{2n^2+3n+1}{6}$$</p>\n<p>Summing for $n=1$ to $10$, with $\\sum n^2=\\dfrac{10\\cdot 11\\cdot 21}{6}=385$ and $\\sum n=\\dfrac{10\\cdot 11}{2}=55$:</p>\n<p>$$S_{10}=\\dfrac{1}{6}\\left(2\\times 385+3\\times 55+10\\right)=\\dfrac{770+165+10}{6}=\\dfrac{945}{6}=\\dfrac{315}{2}$$</p>\n<p>Hence, the correct option is (C).</p>"
              },
              "hi": {
                "direction": null,
                "comprehension": null,
                "content": "<p>$1+\\frac{1}{2}\\left(1^2+2^2\\right)+\\frac{1}{3}\\left(1^2+2^2+3^2\\right)+\\ldots 10$ पदों तक योग बराबर है :</p>\n",
                "options": [
                  {
                    "identifier": "A",
                    "content": "<p>130</p>\n"
                  },
                  {
                    "identifier": "B",
                    "content": "<p>155</p>"
                  },
                  {
                    "identifier": "C",
                    "content": "<p>$\\frac{315}{2}$</p>\n"
                  },
                  {
                    "identifier": "D",
                    "content": "<p>$\\frac{325}{2}$</p>"
                  }
                ],
                "explanation": "<p>$n$वाँ पद है</p>\n<p>$$T_n=\\dfrac{1}{n}\\left(1^2+2^2+\\cdots+n^2\\right)=\\dfrac{1}{n}\\cdot\\dfrac{n(n+1)(2n+1)}{6}=\\dfrac{2n^2+3n+1}{6}$$</p>\n<p>$n=1$ से $10$ तक योग करने पर, जहाँ $\\sum n^2=\\dfrac{10\\cdot 11\\cdot 21}{6}=385$ और $\\sum n=\\dfrac{10\\cdot 11}{2}=55$ है:</p>\n<p>$$S_{10}=\\dfrac{1}{6}\\left(2\\times 385+3\\times 55+10\\right)=\\dfrac{770+165+10}{6}=\\dfrac{945}{6}=\\dfrac{315}{2}$$</p>\n<p>अतः, सही विकल्प (C) है।</p>"
              }
            },
            "section": [
              "chapter",
              "paper"
            ],
            "subject": "mathematics",
            "timeAllotted": 144000,
            "topic": "summation-of-series",
            "type": "mcq",
            "year": 2026,
            "isOutOfSyllabus": false,
            "isBonus": false,
            "tags": [],
            "yearKey": "jee-main-2026-online-6th-april-evening-shift",
            "bookmark": {
              "en": {
                "title": "JEE Main 2026 (Online) 6th April Evening Shift",
                "subTitle": "Sequences and Series • Mathematics",
                "excerpt": "The sum $1+\\frac{1}{2}\\left(1^2+2^2\\right)+\\frac{1}{3}\\left(1^2+2^2+3^2\\right)+\\ldots$ upto 10 terms is equal to :\n"
              },
              "hi": {
                "title": "JEE Main 2026 (Online) 6th April Evening Shift",
                "subTitle": "Sequences and Series • Mathematics",
                "excerpt": "$1+\\frac{1}{2}\\left(1^2+2^2\\right)+\\frac{1}{3}\\left(1^2+2^2+3^2\\right)+\\ldots 10$ पदों तक योग बराबर है :\n"
              }
            },
            "questionId": "mnsik7n2",
            "from": "pq"
          },
          {
            "question_id": "mnsik7m4",
            "chapter": "matrices-and-determinants",
            "chapterGroup": "algebra",
            "country": "in",
            "difficulty": "medium",
            "exam": "jee-main",
            "examGroup": "jee",
            "languages": [
              "en",
              "hi"
            ],
            "marks": 4,
            "negMarks": 1,
            "paperId": "jee-main-2026-online-6th-april-evening-shift",
            "paperTitle": "JEE Main 2026 (Online) 6th April Evening Shift",
            "permalink": "plet-mathrmaleftbeginarraylll1--0--0--3--jee-main-mathematics-trigonometric-functions-and-equations-esfrm9dq0v9cebpg",
            "question": {
              "en": {
                "comprehension": null,
                "direction": null,
                "content": "<p>Let $\\mathrm{A}=\\left[\\begin{array}{lll}1 & 0 & 0 \\\\ 3 & 1 & 0 \\\\ 9 & 3 & 1\\end{array}\\right]$ and $\\mathrm{B}=\\left[\\mathrm{b}_{i j}\\right], 1 \\leq i, j \\leq 3$. If $\\mathrm{B}=\\mathrm{A}^{99}-\\mathrm{I}$, then the value of $\\frac{\\mathrm{b}_{31}-\\mathrm{b}_{21}}{\\mathrm{~b}_{32}}$ is :</p>\n",
                "options": [
                  {
                    "identifier": "A",
                    "content": "<p>99</p>\n"
                  },
                  {
                    "identifier": "B",
                    "content": "<p>199</p>\n"
                  },
                  {
                    "identifier": "C",
                    "content": "<p>149</p>\n"
                  },
                  {
                    "identifier": "D",
                    "content": "<p>159</p>"
                  }
                ],
                "explanation": "<p>$\\begin{aligned} & \\mathrm{A}=\\mathrm{P}+\\mathrm{I} \\\\ & \\mathrm{A}=\\left[\\begin{array}{lll}0 & 0 & 0 \\\\ 3 & 0 & 0 \\\\ 9 & 3 & 0\\end{array}\\right]+\\left[\\begin{array}{lll}1 & 0 & 0 \\\\ 0 & 1 & 0 \\\\ 0 & 0 & 1\\end{array}\\right] \\\\ & \\mathrm{A}=\\mathrm{P}+\\mathrm{I} \\text { where } \\mathrm{P}^3=0 \\\\ & \\mathrm{~A}^{99}=\\mathrm{I}+99 \\mathrm{P}+{ }^{99} \\mathrm{C}_2 \\mathrm{P}^2\\end{aligned}$</p>\n<p>$\\begin{aligned} & \\mathrm{A}^{99}-\\mathrm{I}=99\\left[\\begin{array}{lll}0 & 0 & 0 \\\\ 3 & 0 & 0 \\\\ 9 & 3 & 0\\end{array}\\right]+{ }^{99} \\mathrm{C}_2\\left[\\begin{array}{lll}0 & 0 & 0 \\\\ 0 & 0 & 0 \\\\ 9 & 0 & 0\\end{array}\\right] \\\\ & =\\left[\\begin{array}{ccc}0 & 0 & 0 \\\\ 99 \\times 3 & 0 & 0 \\\\ 44550 & 99 \\times 3 & 0\\end{array}\\right]\\end{aligned}$</p>\n<p>$b_{31}=44550, b_{21}=99 \\times 3, b_{32}=99 \\times 3$</p>\n<p>$$\\therefore $$ $\\frac{\\mathrm{b}_{31}-\\mathrm{b}_{21}}{\\mathrm{~b}_{32}}$ = $\\frac{44550-297}{297}=149$</p>"
              },
              "hi": {
                "direction": null,
                "comprehension": null,
                "content": "<p>माना $\\mathrm{A}=\\left[\\begin{array}{lll} 1 & 0 & 0 \\\\ 3 & 1 & 0 \\\\ 9 & 3 & 1 \\end{array}\\right]$ और $\\mathrm{B}=\\left[\\mathrm{b}_{i j}\\right], 1 \\leq i, j \\leq 3$ हैं। यदि $\\mathrm{B}=\\mathrm{A}^{99}-\\mathrm{I}$ है, तो $\\frac{\\mathrm{b}_{31}-\\mathrm{b}_{21}}{\\mathrm{~b}_{32}}$ का मान है :</p>",
                "options": [
                  {
                    "identifier": "A",
                    "content": "<p>99</p>\n"
                  },
                  {
                    "identifier": "B",
                    "content": "<p>199</p>\n"
                  },
                  {
                    "identifier": "C",
                    "content": "<p>149</p>\n"
                  },
                  {
                    "identifier": "D",
                    "content": "<p>159</p>"
                  }
                ],
                "explanation": "<p>$\\begin{aligned} & \\mathrm{A}=\\mathrm{P}+\\mathrm{I} \\\\ & \\mathrm{A}=\\left[\\begin{array}{lll}0 & 0 & 0 \\\\ 3 & 0 & 0 \\\\ 9 & 3 & 0\\end{array}\\right]+\\left[\\begin{array}{lll}1 & 0 & 0 \\\\ 0 & 1 & 0 \\\\ 0 & 0 & 1\\end{array}\\right] \\\\ & \\mathrm{A}=\\mathrm{P}+\\mathrm{I} \\text{ जहाँ } \\mathrm{P}^3=0 \\\\ & \\mathrm{~A}^{99}=\\mathrm{I}+99 \\mathrm{P}+{ }^{99} \\mathrm{C}_2 \\mathrm{P}^2\\end{aligned}$</p>\n<p>$\\begin{aligned} & \\mathrm{A}^{99}-\\mathrm{I}=99\\left[\\begin{array}{lll}0 & 0 & 0 \\\\ 3 & 0 & 0 \\\\ 9 & 3 & 0\\end{array}\\right]+{ }^{99} \\mathrm{C}_2\\left[\\begin{array}{lll}0 & 0 & 0 \\\\ 0 & 0 & 0 \\\\ 9 & 0 & 0\\end{array}\\right] \\\\ & =\\left[\\begin{array}{ccc}0 & 0 & 0 \\\\ 99 \\times 3 & 0 & 0 \\\\ 44550 & 99 \\times 3 & 0\\end{array}\\right]\\end{aligned}$</p>\n<p>$b_{31}=44550, b_{21}=99 \\times 3, b_{32}=99 \\times 3$</p>\n<p>$$\\therefore $$ $\\frac{\\mathrm{b}_{31}-\\mathrm{b}_{21}}{\\mathrm{~b}_{32}}$ = $\\frac{44550-297}{297}=149$</p>"
              }
            },
            "section": [
              "chapter",
              "paper"
            ],
            "subject": "mathematics",
            "timeAllotted": 144000,
            "topic": "multiplication-of-matrices",
            "type": "mcq",
            "year": 2026,
            "isOutOfSyllabus": false,
            "isBonus": false,
            "tags": [],
            "yearKey": "jee-main-2026-online-6th-april-evening-shift",
            "bookmark": {
              "en": {
                "title": "JEE Main 2026 (Online) 6th April Evening Shift",
                "subTitle": "Matrices and Determinants • Mathematics",
                "excerpt": "Let $\\mathrm{A}=\\left[\\begin{array}{lll}1 & 0 & 0 \\\\ 3 & 1 & 0 \\\\ 9 & 3 & 1\\end{array}\\right]$ and $\\mathrm{B}=\\left[\\mathrm{b}_{i j}\\right], 1 \\leq i, j \\leq 3$. If $\\mathrm{B}=\\mathrm{A}^{99}-\\mathrm{I}$, then the value of $\\frac{\\mathrm{..."
              },
              "hi": {
                "title": "JEE Main 2026 (Online) 6th April Evening Shift",
                "subTitle": "Matrices and Determinants • Mathematics",
                "excerpt": "माना $\\mathrm{A}=\\left[\\begin{array}{lll} 1 & 0 & 0 \\\\ 3 & 1 & 0 \\\\ 9 & 3 & 1 \\end{array}\\right]$ और $\\mathrm{B}=\\left[\\mathrm{b}_{i j}\\right], 1 \\leq i, j \\leq 3$ हैं। यदि $\\mathrm{B}=\\mathrm{A}^{99}-\\mathrm{I}$ है, तो $\\frac{\\mathrm{b}_{3..."
              }
            },
            "questionId": "mnsik7m4",
            "from": "pq"
          },
          {
            "question_id": "mnsik7ky",
            "chapter": "matrices-and-determinants",
            "chapterGroup": "algebra",
            "country": "in",
            "difficulty": "hard",
            "exam": "jee-main",
            "examGroup": "jee",
            "languages": [
              "en",
              "hi"
            ],
            "marks": 4,
            "negMarks": 1,
            "paperId": "jee-main-2026-online-6th-april-evening-shift",
            "paperTitle": "JEE Main 2026 (Online) 6th April Evening Shift",
            "permalink": "pthe-sum-of-all-possible-values-of-theta-in02-pi-jee-main-mathematics-trigonometric-functions-and-equations-einzwhfkdptoha82",
            "question": {
              "en": {
                "comprehension": null,
                "direction": null,
                "content": "<p>The sum of all possible values of $\\theta \\in[0,2 \\pi]$, for which the system of equations :</p>\n<p>$$ \\begin{aligned} & x \\cos 3 \\theta-8 y-12 z=0 \\\\ & x \\cos 2 \\theta+3 y+3 z=0 \\\\ & x+y+3 z=0 \\end{aligned} $$</p>\n<p>has a non-trivial solution, is equal to :</p>\n",
                "options": [
                  {
                    "identifier": "A",
                    "content": "<p>${ }\\pi$</p>\n"
                  },
                  {
                    "identifier": "B",
                    "content": "<p>$2 \\pi$</p>\n"
                  },
                  {
                    "identifier": "C",
                    "content": "<p>$3 \\pi$</p>\n"
                  },
                  {
                    "identifier": "D",
                    "content": "<p>$4 \\pi$</p>"
                  }
                ],
                "explanation": "<p>$\\begin{aligned} & \\left|\\begin{array}{ccc}\\cos 3 \\theta & -8 & -12 \\\\ \\cos 2 \\theta & 3 & 3 \\\\ 1 & 1 & 3\\end{array}\\right|=0 \\\\ & \\left|\\begin{array}{ccc}\\cos 3 \\theta & -8 & -4 \\\\ \\cos 2 \\theta & 3 & 1 \\\\ 1 & 1 & 1\\end{array}\\right|=0\\end{aligned}$</p>\n<p>$\\begin{aligned} & \\left(C_1 \\rightarrow C_1-C_2\\right) \\& C_2 \\rightarrow C_2-C_3 \\\\ & \\left|\\begin{array}{ccc}\\cos 3 \\theta+8 & -4 & -4 \\\\ \\cos 2 \\theta-3 & 2 & 1 \\\\ 0 & 0 & 1\\end{array}\\right|=0\\end{aligned}$</p>\n<p>$\\begin{aligned} & 2 \\cos 3 \\theta+16+4 \\cos 2 \\theta-12=0 \\\\ & \\left(4 \\cos ^3 \\theta-3 \\cos \\theta\\right)+2\\left(2 \\cos ^2 \\theta-1\\right)+2=0 \\\\ & 4 \\cos ^3 \\theta+4 \\cos ^2 \\theta-3 \\cos \\theta=0 \\\\ & \\cos \\theta\\left(4 \\cos ^2 \\theta+4 \\cos \\theta-3\\right)=0 \\\\ & \\cos \\theta(2 \\cos \\theta+3)(2 \\cos \\theta-1)=0 \\\\ & \\cos \\theta=0, \\frac{1}{2},-\\frac{3}{2} \\text { (rejected) } \\\\ & \\theta=\\frac{\\pi}{2}, \\frac{3 \\pi}{2}, \\frac{\\pi}{3}, \\frac{5 \\pi}{3} \\\\ & \\text { Sum }=4 \\pi\\end{aligned}$</p>"
              },
              "hi": {
                "direction": null,
                "comprehension": null,
                "content": "<p>$\\theta \\in[0,2 \\pi]$ के संभव मानों, जिनके लिए समीकरण निकाय</p>\n<p>$$ \\begin{aligned} & x \\cos 3 \\theta-8 y-12 z=0 \\\\ & x \\cos 2 \\theta+3 y+3 z=0 \\\\ & x+y+3 z=0 \\end{aligned} $$</p>\n<p>का एक अतुच्छ हल है, का योग है :</p>\n",
                "options": [
                  {
                    "identifier": "A",
                    "content": "<p>$\\pi$</p>\n"
                  },
                  {
                    "identifier": "B",
                    "content": "<p>$2 \\pi$</p>\n"
                  },
                  {
                    "identifier": "C",
                    "content": "<p>$3 \\pi$</p>"
                  },
                  {
                    "identifier": "D",
                    "content": "<p>$4 \\pi$</p>"
                  }
                ],
                "explanation": "<p>$\\begin{aligned} & \\left|\\begin{array}{ccc}\\cos 3 \\theta & -8 & -12 \\\\ \\cos 2 \\theta & 3 & 3 \\\\ 1 & 1 & 3\\end{array}\\right|=0 \\\\ & \\left|\\begin{array}{ccc}\\cos 3 \\theta & -8 & -4 \\\\ \\cos 2 \\theta & 3 & 1 \\\\ 1 & 1 & 1\\end{array}\\right|=0\\end{aligned}$</p>\n<p>$\\begin{aligned} & \\left(C_1 \\rightarrow C_1-C_2\\right) \\& C_2 \\rightarrow C_2-C_3 \\\\ & \\left|\\begin{array}{ccc}\\cos 3 \\theta+8 & -4 & -4 \\\\ \\cos 2 \\theta-3 & 2 & 1 \\\\ 0 & 0 & 1\\end{array}\\right|=0\\end{aligned}$</p>\n<p>$\\begin{aligned} & 2 \\cos 3 \\theta+16+4 \\cos 2 \\theta-12=0 \\\\ & \\left(4 \\cos ^3 \\theta-3 \\cos \\theta\\right)+2\\left(2 \\cos ^2 \\theta-1\\right)+2=0 \\\\ & 4 \\cos ^3 \\theta+4 \\cos ^2 \\theta-3 \\cos \\theta=0 \\\\ & \\cos \\theta\\left(4 \\cos ^2 \\theta+4 \\cos \\theta-3\\right)=0 \\\\ & \\cos \\theta(2 \\cos \\theta+3)(2 \\cos \\theta-1)=0 \\\\ & \\cos \\theta=0, \\frac{1}{2},-\\frac{3}{2} \\text { (अस्वीकृत) } \\\\ & \\theta=\\frac{\\pi}{2}, \\frac{3 \\pi}{2}, \\frac{\\pi}{3}, \\frac{5 \\pi}{3} \\\\ & \\text { योग }=4 \\pi\\end{aligned}$</p>"
              }
            },
            "section": [
              "chapter",
              "paper"
            ],
            "subject": "mathematics",
            "timeAllotted": 144000,
            "topic": "solutions-of-system-of-linear-equations-in-two-or-three-variables-using-determinants-and-matrices",
            "type": "mcq",
            "year": 2026,
            "isOutOfSyllabus": false,
            "isBonus": false,
            "tags": [],
            "yearKey": "jee-main-2026-online-6th-april-evening-shift",
            "bookmark": {
              "en": {
                "title": "JEE Main 2026 (Online) 6th April Evening Shift",
                "subTitle": "Matrices and Determinants • Mathematics",
                "excerpt": "The sum of all possible values of $\\theta \\in[0,2 \\pi]$, for which the system of equations :\n$$ \\begin{aligned} & x \\cos 3 \\theta-8 y-12 z=0 \\\\ & x \\cos 2 \\theta+3 y+3 z=0 \\\\ & x+y+3 z=0 \\end{aligned} $$\nhas a non-trivial solution, is equal..."
              },
              "hi": {
                "title": "JEE Main 2026 (Online) 6th April Evening Shift",
                "subTitle": "Matrices and Determinants • Mathematics",
                "excerpt": "$\\theta \\in[0,2 \\pi]$ के संभव मानों, जिनके लिए समीकरण निकाय\n$$ \\begin{aligned} & x \\cos 3 \\theta-8 y-12 z=0 \\\\ & x \\cos 2 \\theta+3 y+3 z=0 \\\\ & x+y+3 z=0 \\end{aligned} $$\nका एक अतुच्छ हल है, का योग है :\n"
              }
            },
            "questionId": "mnsik7ky",
            "from": "pq"
          },
          {
            "question_id": "mnsik7k3",
            "chapter": "complex-numbers",
            "chapterGroup": "algebra",
            "country": "in",
            "difficulty": "medium",
            "exam": "jee-main",
            "examGroup": "jee",
            "languages": [
              "en",
              "hi"
            ],
            "marks": 4,
            "negMarks": 1,
            "paperId": "jee-main-2026-online-6th-april-evening-shift",
            "paperTitle": "JEE Main 2026 (Online) 6th April Evening Shift",
            "permalink": "plet-sleftz-in-mathbbc-z2sqrt6-i-z-30righ-jee-main-mathematics-trigonometric-functions-and-equations-grr19igantuc3n2a",
            "question": {
              "en": {
                "comprehension": null,
                "direction": null,
                "content": "<p>Let $S=\\left\\{z \\in \\mathbb{C}: z^2+\\sqrt{6} i z-3=0\\right\\}$. Then $\\sum\\limits_{z \\in S} z^8$ is equal to :</p>\n",
                "options": [
                  {
                    "identifier": "A",
                    "content": "<p>162</p>"
                  },
                  {
                    "identifier": "B",
                    "content": "<p>184</p>\n"
                  },
                  {
                    "identifier": "C",
                    "content": "<p>262</p>\n"
                  },
                  {
                    "identifier": "D",
                    "content": "<p>324</p>"
                  }
                ],
                "explanation": "<p>The roots of $z^2+\\sqrt{6}\\,iz-3=0$ are</p>\n<p>$$z=\\dfrac{-\\sqrt{6}\\,i\\pm\\sqrt{(\\sqrt{6}\\,i)^2+12}}{2}=\\dfrac{-\\sqrt{6}\\,i\\pm\\sqrt{6}}{2}=\\dfrac{\\sqrt{6}}{2}(\\pm 1-i)$$</p>\n<p>Each root has modulus $\\dfrac{\\sqrt{6}}{2}\\cdot\\sqrt{2}=\\sqrt{3}$; the argument of $\\dfrac{\\sqrt{6}}{2}(1-i)$ is $-\\dfrac{\\pi}{4}$ and that of $\\dfrac{\\sqrt{6}}{2}(-1-i)$ is $-\\dfrac{3\\pi}{4}$.</p>\n<p>By De Moivre's theorem, $z^8$ has modulus $(\\sqrt{3})^8=81$ and argument $8\\left(-\\dfrac{\\pi}{4}\\right)=-2\\pi$ or $8\\left(-\\dfrac{3\\pi}{4}\\right)=-6\\pi$, both multiples of $2\\pi$, so each $z^8=81$.</p>\n<p>$$\\sum\\limits_{z\\in S} z^8=81+81=162$$</p>\n<p>Hence, the correct option is (A).</p>"
              },
              "hi": {
                "direction": null,
                "comprehension": null,
                "content": "<p>माना $S=\\left\\{z \\in \\mathbb{C}: z^2+\\sqrt{6} i z-3=0\\right\\}$ है। तो $\\sum\\limits_{z \\in S} z^8$ बराबर है :</p>\n\n\n",
                "options": [
                  {
                    "identifier": "A",
                    "content": "<p>162</p>"
                  },
                  {
                    "identifier": "B",
                    "content": "<p>184</p>\n"
                  },
                  {
                    "identifier": "C",
                    "content": "<p>262</p>"
                  },
                  {
                    "identifier": "D",
                    "content": "<p>324</p>"
                  }
                ],
                "explanation": "<p>$z^2+\\sqrt{6}\\,iz-3=0$ के मूल हैं</p>\n<p>$$z=\\dfrac{-\\sqrt{6}\\,i\\pm\\sqrt{(\\sqrt{6}\\,i)^2+12}}{2}=\\dfrac{-\\sqrt{6}\\,i\\pm\\sqrt{6}}{2}=\\dfrac{\\sqrt{6}}{2}(\\pm 1-i)$$</p>\n<p>प्रत्येक मूल का मापांक $\\dfrac{\\sqrt{6}}{2}\\cdot\\sqrt{2}=\\sqrt{3}$ है; $\\dfrac{\\sqrt{6}}{2}(1-i)$ का कोणांक $-\\dfrac{\\pi}{4}$ तथा $\\dfrac{\\sqrt{6}}{2}(-1-i)$ का कोणांक $-\\dfrac{3\\pi}{4}$ है।</p>\n<p>डी मोयवर प्रमेय से, $z^8$ का मापांक $(\\sqrt{3})^8=81$ तथा कोणांक $8\\left(-\\dfrac{\\pi}{4}\\right)=-2\\pi$ या $8\\left(-\\dfrac{3\\pi}{4}\\right)=-6\\pi$ है, दोनों $2\\pi$ के गुणज हैं, इसलिए प्रत्येक $z^8=81$ है।</p>\n<p>$$\\sum\\limits_{z\\in S} z^8=81+81=162$$</p>\n<p>अतः, सही विकल्प (A) है।</p>"
              }
            },
            "section": [
              "chapter",
              "paper"
            ],
            "subject": "mathematics",
            "timeAllotted": 144000,
            "topic": "algebra-of-complex-numbers",
            "type": "mcq",
            "year": 2026,
            "isOutOfSyllabus": false,
            "isBonus": false,
            "tags": [],
            "yearKey": "jee-main-2026-online-6th-april-evening-shift",
            "bookmark": {
              "en": {
                "title": "JEE Main 2026 (Online) 6th April Evening Shift",
                "subTitle": "Complex Numbers • Mathematics",
                "excerpt": "Let $S=\\left\\{z \\in \\mathbb{C}: z^2+\\sqrt{6} i z-3=0\\right\\}$. Then $\\sum\\limits_{z \\in S} z^8$ is equal to :\n"
              },
              "hi": {
                "title": "JEE Main 2026 (Online) 6th April Evening Shift",
                "subTitle": "Complex Numbers • Mathematics",
                "excerpt": "माना $S=\\left\\{z \\in \\mathbb{C}: z^2+\\sqrt{6} i z-3=0\\right\\}$ है। तो $\\sum\\limits_{z \\in S} z^8$ बराबर है :\n\n\n"
              }
            },
            "questionId": "mnsik7k3",
            "from": "pq"
          },
          {
            "question_id": "mnsik7j4",
            "chapter": "sequences-and-series",
            "chapterGroup": "algebra",
            "country": "in",
            "difficulty": "medium",
            "exam": "jee-main",
            "examGroup": "jee",
            "languages": [
              "en",
              "hi"
            ],
            "marks": 4,
            "negMarks": 1,
            "paperId": "jee-main-2026-online-6th-april-evening-shift",
            "paperTitle": "JEE Main 2026 (Online) 6th April Evening Shift",
            "permalink": "pconsider-the-quadratic-equation-leftn2-2-n2right-x-jee-main-mathematics-trigonometric-functions-and-equations-jwwbrsde37mukp1z",
            "question": {
              "en": {
                "comprehension": null,
                "direction": null,
                "content": "<p>Consider the quadratic equation $\\left(n^2-2 n+2\\right) x^2-3 x+\\left(n^2-2 n+2\\right)^2=0, n \\in \\mathbf{R}$. Let $\\alpha$ be the minimum value of the product of its roots and $\\beta$ be the maximum value of the sum of its roots. Then the sum of the first six terms of the G.P., whose first term is $\\alpha$ and the common ratio is $\\frac{\\alpha}{\\beta}$, is :</p>",
                "options": [
                  {
                    "identifier": "A",
                    "content": "<p>$\\frac{61}{37}$</p>\n"
                  },
                  {
                    "identifier": "B",
                    "content": "<p>$\\frac{121}{81}$</p>\n"
                  },
                  {
                    "identifier": "C",
                    "content": "<p>$\\frac{364}{243}$</p>\n"
                  },
                  {
                    "identifier": "D",
                    "content": "<p>$\\frac{1093}{729}$</p>"
                  }
                ],
                "explanation": "<p>For the quadratic equation</p>\n<p>$$ \\left(n^2-2n+2\\right)x^2-3x+\\left(n^2-2n+2\\right)^2=0, $$</p>\n<p>let us first compare it with the standard quadratic form</p>\n<p>$$ ax^2+bx+c=0. $$</p>\n<p>So,</p>\n<p>$$ a=n^2-2n+2,\\qquad b=-3,\\qquad c=\\left(n^2-2n+2\\right)^2. $$</p>\n<p>Now rewrite $a$ in a simpler form:</p>\n<p>$$ n^2-2n+2=(n-1)^2+1. $$</p>\n<p>Hence,</p>\n<p>$$ a=(n-1)^2+1. $$</p>\n<p>Since $(n-1)^2 \\ge 0$, we get</p>\n<p>$$ a \\ge 1. $$</p>\n<p>Now, for a quadratic equation, by Vieta’s formulas:</p>\n<ul>\n<li><p>Sum of roots $= -\\dfrac{b}{a}$</p></li>\n<li><p>Product of roots $= \\dfrac{c}{a}$</p></li>\n</ul>\n<p>So here,</p>\n<p>$$ \\text{Sum of roots}=\\frac{3}{a} $$</p>\n<p>and</p>\n<p>$$ \\text{Product of roots}=\\frac{a^2}{a}=a. $$</p>\n<p>Therefore,</p>\n<p>$$ \\text{Product of roots}=(n-1)^2+1. $$</p>\n<p>So the minimum value of the product is clearly</p>\n<p>$$ \\alpha=1, $$</p>\n<p>attained when $n=1$.</p>\n<p>Now the sum of roots is</p>\n<p>$$ \\frac{3}{(n-1)^2+1}. $$</p>\n<p>Since the denominator is minimum when $(n-1)^2=0$, the maximum value of the sum is</p>\n<p>$$ \\beta=\\frac{3}{1}=3. $$</p>\n<p>So we have</p>\n<p>$$ \\alpha=1,\\qquad \\beta=3. $$</p>\n<p>Now the G.P. has</p>\n<ul>\n<li><p>first term $a=\\alpha=1$</p></li>\n<li><p>common ratio $r=\\dfrac{\\alpha}{\\beta}=\\dfrac{1}{3}$</p></li>\n</ul>\n<p>We need the sum of first six terms:</p>\n<p>$$ S_6=a\\cdot \\frac{1-r^6}{1-r}. $$</p>\n<p>Substitute the values:</p>\n<p>$$ S_6=1\\cdot \\frac{1-\\left(\\frac13\\right)^6}{1-\\frac13}. $$</p>\n<p>Now,</p>\n<p>$$ \\left(\\frac13\\right)^6=\\frac{1}{729} $$</p>\n<p>and</p>\n<p>$$ 1-\\frac13=\\frac23. $$</p>\n<p>Hence,</p>\n<p>$$ S_6=\\frac{1-\\frac{1}{729}}{\\frac23} =\\frac{\\frac{728}{729}}{\\frac23} =\\frac{728}{729}\\cdot \\frac32. $$</p>\n<p>So,</p>\n<p>$$ S_6=\\frac{1092}{729} =\\frac{364}{243}. $$</p>\n<p>Therefore, the required sum is</p>\n<p>$$ \\boxed{\\frac{364}{243}}. $$</p>\n<p>So the correct option is</p>\n<p>$$ \\boxed{\\text{Option C}}. $$</p>"
              },
              "hi": {
                "direction": null,
                "comprehension": null,
                "content": "<p>द्विघातीय समीकरण $\\left(\\mathrm{n}^2-2 \\mathrm{n}+2\\right) x^2-3 x+\\left(\\mathrm{n}^2-2 \\mathrm{n}+2\\right)^2=0, \\mathrm{n} \\in \\mathbf{R}$ का विचार कीजिए। माना इसके मूलों के गुणनफल का न्यूनतम मान $\\alpha$ है और इसके मूलों के योगफल का अधिकतम मान $\\beta$ है। तो उस G.P., जिसका प्रथम पद $\\alpha$ और सार्व अनुपात $\\frac{\\alpha}{\\beta}$ है, के प्रथम छह पदों का योग है :</p>\n\n\n\n",
                "options": [
                  {
                    "identifier": "A",
                    "content": "<p>$\\frac{61}{37}$</p>"
                  },
                  {
                    "identifier": "B",
                    "content": "<p>$\\frac{121}{81}$</p>"
                  },
                  {
                    "identifier": "C",
                    "content": "<p>$\\frac{364}{243}$</p>"
                  },
                  {
                    "identifier": "D",
                    "content": "<p>$\\frac{1093}{729}$</p>"
                  }
                ],
                "explanation": "<p>द्विघात समीकरण के लिए</p>\n<p>$$ \\left(n^2-2n+2\\right)x^2-3x+\\left(n^2-2n+2\\right)^2=0, $$</p>\n<p>आइए सबसे पहले इसकी तुलना मानक द्विघात रूप से करें</p>\n<p>$$ ax^2+bx+c=0. $$</p>\n<p>इसलिए,</p>\n<p>$$ a=n^2-2n+2,\\qquad b=-3,\\qquad c=\\left(n^2-2n+2\\right)^2. $$</p>\n<p>अब $a$ को एक सरल रूप में फिर से लिखें:</p>\n<p>$$ n^2-2n+2=(n-1)^2+1. $$</p>\n<p>अतः,</p>\n<p>$$ a=(n-1)^2+1. $$</p>\n<p>चूंकि $(n-1)^2 \\ge 0$, हमें प्राप्त होता है</p>\n<p>$$ a \\ge 1. $$</p>\n<p>अब, एक द्विघात समीकरण के लिए, विएटा के सूत्रों (Vieta’s formulas) द्वारा:</p>\n<ul>\n<li><p>मूलों का योग $= -\\dfrac{b}{a}$</p></li>\n<li><p>मूलों का गुणनफल $= \\dfrac{c}{a}$</p></li>\n</ul>\n<p>इसलिए यहाँ,</p>\n<p>$$ \\text{मूलों का योग}=\\frac{3}{a} $$</p>\n<p>और</p>\n<p>$$ \\text{मूलों का गुणनफल}=\\frac{a^2}{a}=a. $$</p>\n<p>इसलिए,</p>\n<p>$$ \\text{मूलों का गुणनफल}=(n-1)^2+1. $$</p>\n<p>इसलिए यह स्पष्ट है कि गुणनफल का न्यूनतम मान है</p>\n<p>$$ \\alpha=1, $$</p>\n<p>जो $n=1$ होने पर प्राप्त होता है।</p>\n<p>अब मूलों का योग है</p>\n<p>$$ \\frac{3}{(n-1)^2+1}. $$</p>\n<p>चूंकि हर तब न्यूनतम होता है जब $(n-1)^2=0$, योग का अधिकतम मान है</p>\n<p>$$ \\beta=\\frac{3}{1}=3. $$</p>\n<p>इसलिए हमारे पास है</p>\n<p>$$ \\alpha=1,\\qquad \\beta=3. $$</p>\n<p>अब गुणोत्तर श्रेढ़ी (G.P.) में है</p>\n<ul>\n<li><p>प्रथम पद $a=\\alpha=1$</p></li>\n<li><p>सार्व अनुपात $r=\\dfrac{\\alpha}{\\beta}=\\dfrac{1}{3}$</p></li>\n</ul>\n<p>हमें पहले छह पदों के योग की आवश्यकता है:</p>\n<p>$$ S_6=a\\cdot \\frac{1-r^6}{1-r}. $$</p>\n<p>मान रखने पर:</p>\n<p>$$ S_6=1\\cdot \\frac{1-\\left(\\frac13\\right)^6}{1-\\frac13}. $$</p>\n<p>अब,</p>\n<p>$$ \\left(\\frac13\\right)^6=\\frac{1}{729} $$</p>\n<p>और</p>\n<p>$$ 1-\\frac13=\\frac23. $$</p>\n<p>अतः,</p>\n<p>$$ S_6=\\frac{1-\\frac{1}{729}}{\\frac23} =\\frac{\\frac{728}{729}}{\\frac23} =\\frac{728}{729}\\cdot \\frac32. $$</p>\n<p>इसलिए,</p>\n<p>$$ S_6=\\frac{1092}{729} =\\frac{364}{243}. $$</p>\n<p>इसलिए, अभीष्ट योग है</p>\n<p>$$ \\boxed{\\frac{364}{243}}. $$</p>\n<p>अतः सही विकल्प है</p>\n<p>$$ \\boxed{\\text{विकल्प C}}. $$</p>"
              }
            },
            "section": [
              "chapter",
              "paper"
            ],
            "subject": "mathematics",
            "timeAllotted": 144000,
            "topic": "geometric-progression",
            "type": "mcq",
            "year": 2026,
            "isOutOfSyllabus": false,
            "isBonus": false,
            "tags": [],
            "yearKey": "jee-main-2026-online-6th-april-evening-shift",
            "bookmark": {
              "en": {
                "title": "JEE Main 2026 (Online) 6th April Evening Shift",
                "subTitle": "Sequences and Series • Mathematics",
                "excerpt": "Consider the quadratic equation $\\left(n^2-2 n+2\\right) x^2-3 x+\\left(n^2-2 n+2\\right)^2=0, n \\in \\mathbf{R}$. Let $\\alpha$ be the minimum value of the product of its roots and $\\beta$ be the maximum value of the sum of its roots. Then the ..."
              },
              "hi": {
                "title": "JEE Main 2026 (Online) 6th April Evening Shift",
                "subTitle": "Sequences and Series • Mathematics",
                "excerpt": "द्विघातीय समीकरण $\\left(\\mathrm{n}^2-2 \\mathrm{n}+2\\right) x^2-3 x+\\left(\\mathrm{n}^2-2 \\mathrm{n}+2\\right)^2=0, \\mathrm{n} \\in \\mathbf{R}$ का विचार कीजिए। माना इसके मूलों के गुणनफल का न्यूनतम मान $\\alpha$ है और इसके मूलों के योगफल का अधिकत..."
              }
            },
            "questionId": "mnsik7j4",
            "from": "pq"
          },
          {
            "question_id": "mnsik7i8",
            "chapter": "functions",
            "chapterGroup": "calculus",
            "country": "in",
            "difficulty": "medium",
            "exam": "jee-main",
            "examGroup": "jee",
            "languages": [
              "en",
              "hi"
            ],
            "marks": 4,
            "negMarks": 1,
            "paperId": "jee-main-2026-online-6th-april-evening-shift",
            "paperTitle": "JEE Main 2026 (Online) 6th April Evening Shift",
            "permalink": "plet-f-mathbfr-rightarrow-mathbfr-be-defined-as-jee-main-mathematics-trigonometric-functions-and-equations-gz5dkcgk7wc48oik",
            "question": {
              "en": {
                "comprehension": null,
                "direction": null,
                "content": "<p>Let $f: \\mathbf{R} \\rightarrow \\mathbf{R}$ be defined as $f(x)=\\frac{2 x^2-3 x+2}{3 x^2+x+3}$. Then $f$ is :</p>\n",
                "options": [
                  {
                    "identifier": "A",
                    "content": "<p>both one-one and onto</p>\n"
                  },
                  {
                    "identifier": "B",
                    "content": "<p>one-one but not onto</p>\n"
                  },
                  {
                    "identifier": "C",
                    "content": "<p>onto but not one-one</p>\n"
                  },
                  {
                    "identifier": "D",
                    "content": "<p>neither one-one nor onto</p>"
                  }
                ],
                "explanation": "<p>To determine the nature of the given function, let us carefully analyze it for both the one-one (injective) and onto (surjective) properties. The function is given by:</p>\n<p>$$f(x)=\\frac{2 x^2-3 x+2}{3 x^2+x+3}$$</p>\n<p>where the domain is the set of real numbers $\\mathbf{R}$ and the codomain is also $\\mathbf{R}$.</p>\n<p><strong>Checking if the function is one-one</strong></p>\n<p>A function $f: \\mathbf{R} \\rightarrow \\mathbf{R}$ is said to be one-one if every element in the domain has a distinct image in the codomain. That is, if $f(x_1) = f(x_2)$, then we must have $x_1 = x_2$.</p>\n<p>Let us check if we can find two different real values of $x$ that give the same value for $f(x)$. Let us set $f(x) = 1$ and solve for $x$:</p>\n<p>$$\\frac{2 x^2-3 x+2}{3 x^2+x+3} = 1$$</p>\n<p>Cross-multiplying, we obtain:</p>\n<p>$$2 x^2-3 x+2 = 3 x^2+x+3$$</p>\n<p>Bringing all terms to one side, we get:</p>\n<p>$$x^2 + 4x + 1 = 0$$</p>\n<p>Using the quadratic formula to find the roots:</p>\n<p>$$x = \\frac{-4 \\pm \\sqrt{16 - 4(1)(1)}}{2} = \\frac{-4 \\pm \\sqrt{12}}{2} = -2 \\pm \\sqrt{3}$$</p>\n<p>Since we found two distinct real values, $x_1 = -2 + \\sqrt{3}$ and $x_2 = -2 - \\sqrt{3}$, such that $f(x_1) = f(x_2) = 1$, the function is not one-one.</p>\n<p><strong>Checking if the function is onto</strong></p>\n<p>A function is onto if its range is equal to its codomain. Here, the codomain is $\\mathbf{R}$. To find the range, let us set $f(x) = y$:</p>\n<p>$$y = \\frac{2 x^2-3 x+2}{3 x^2+x+3}$$</p>\n<p>Cross-multiplying gives us:</p>\n<p>$$y(3x^2 + x + 3) = 2x^2 - 3x + 2$$</p>\n<p>$$3yx^2 + yx + 3y = 2x^2 - 3x + 2$$</p>\n<p>Grouping the terms by the powers of $x$, we form a quadratic equation in $x$:</p>\n<p>$$(3y - 2)x^2 + (y + 3)x + (3y - 2) = 0$$</p>\n<p>Since $x$ is a real number, the discriminant ($D$) of this quadratic equation must be greater than or equal to zero ($D \\geq 0$).</p>\n<p>$$D = (y + 3)^2 - 4(3y - 2)(3y - 2) \\geq 0$$</p>\n<p>$$(y + 3)^2 - 4(3y - 2)^2 \\geq 0$$</p>\n<p>This is in the form of $a^2 - b^2 \\geq 0$, which can be factored as $(a-b)(a+b) \\geq 0$. Here, $a = y+3$ and $b = 2(3y-2) = 6y-4$:</p>\n<p>$$[(y + 3) - (6y - 4)][(y + 3) + (6y - 4)] \\geq 0$$</p>\n<p>$$(-5y + 7)(7y - 1) \\geq 0$$</p>\n<p>To solve this inequality, we can multiply by $-1$ (which reverses the inequality sign):</p>\n<p>$$(5y - 7)(7y - 1) \\leq 0$$</p>\n<p>The critical points are $y = \\frac{1}{7}$ and $y = \\frac{7}{5}$. Based on the inequality, $y$ must lie between these two values:</p>\n<p>$$\\frac{1}{7} \\leq y \\leq \\frac{7}{5}$$</p>\n<p>This means the range of the function is the closed interval $\\left[ \\frac{1}{7}, \\frac{7}{5} \\right]$. </p>\n<p>Because the range is a small subset of the real numbers and not equal to the entire codomain $\\mathbf{R}$, the function is not onto.</p>\n<p><strong>Conclusion:</strong></p>\n<p>Since $f(x)$ is neither one-one nor onto, the correct statement is given by Option D.</p>\n<p>Option D</p>"
              },
              "hi": {
                "direction": null,
                "comprehension": null,
                "content": "<p>माना $f: \\mathbf{R} \\rightarrow \\mathbf{R}, f(x)=\\frac{2 x^2-3 x+2}{3 x^2+x+3}$ द्वारा परिभाषित है। तो $f:$</p>\n\n\n",
                "options": [
                  {
                    "identifier": "A",
                    "content": "<p>एकैकी और आच्छादक दोनों है</p>"
                  },
                  {
                    "identifier": "B",
                    "content": "<p>एकैकी है किंतु आच्छादक नहीं है</p>"
                  },
                  {
                    "identifier": "C",
                    "content": "<p>आच्छादक है किंतु एकैकी नहीं है</p>"
                  },
                  {
                    "identifier": "D",
                    "content": "<p>न तो एकैकी है और न ही आच्छादक है</p>\n"
                  }
                ],
                "explanation": "<p>दिए गए फलन की प्रकृति निर्धारित करने के लिए, आइए हम इसके एकैकी (injective) और आच्छादक (surjective) दोनों गुणों का सावधानीपूर्वक विश्लेषण करें। फलन इस प्रकार दिया गया है:</p>\n<p>$$f(x)=\\frac{2 x^2-3 x+2}{3 x^2+x+3}$$</p>\n<p>जहाँ प्रांत वास्तविक संख्याओं का समुच्चय $\\mathbf{R}$ है और सहप्रांत भी $\\mathbf{R}$ है।</p>\n<p><strong>जांच करना कि क्या फलन एकैकी है</strong></p>\n<p>एक फलन $f: \\mathbf{R} \\rightarrow \\mathbf{R}$ को एकैकी कहा जाता है, यदि प्रांत के प्रत्येक अवयव का सहप्रांत में एक भिन्न प्रतिबिंब हो। अर्थात्, यदि $f(x_1) = f(x_2)$ है, तो $x_1 = x_2$ होना चाहिए।</p>\n<p>आइए जाँच करें कि क्या हम $x$ के दो भिन्न वास्तविक मान प्राप्त कर सकते हैं जो $f(x)$ के लिए समान मान देते हों। आइए $f(x) = 1$ रखें और $x$ के लिए हल करें:</p>\n<p>$$\\frac{2 x^2-3 x+2}{3 x^2+x+3} = 1$$</p>\n<p>वज्र-गुणन (क्रॉस-गुणा) करने पर, हमें प्राप्त होता है:</p>\n<p>$$2 x^2-3 x+2 = 3 x^2+x+3$$</p>\n<p>सभी पदों को एक तरफ लाने पर, हमें मिलता है:</p>\n<p>$$x^2 + 4x + 1 = 0$$</p>\n<p>मूल ज्ञात करने के लिए द्विघात सूत्र का उपयोग करने पर:</p>\n<p>$$x = \\frac{-4 \\pm \\sqrt{16 - 4(1)(1)}}{2} = \\frac{-4 \\pm \\sqrt{12}}{2} = -2 \\pm \\sqrt{3}$$</p>\n<p>चूंकि हमें दो भिन्न वास्तविक मान, $x_1 = -2 + \\sqrt{3}$ और $x_2 = -2 - \\sqrt{3}$ मिले हैं, जिसके लिए $f(x_1) = f(x_2) = 1$ है, इसलिए फलन एकैकी नहीं है।</p>\n<p><strong>जांच करना कि क्या फलन आच्छादक है</strong></p>\n<p>कोई फलन आच्छादक होता है यदि उसका परिसर उसके सहप्रांत के बराबर हो। यहाँ, सहप्रांत $\\mathbf{R}$ है। परिसर ज्ञात करने के लिए, आइए $f(x) = y$ रखें:</p>\n<p>$$y = \\frac{2 x^2-3 x+2}{3 x^2+x+3}$$</p>\n<p>वज्र-गुणन करने पर हमें मिलता है:</p>\n<p>$$y(3x^2 + x + 3) = 2x^2 - 3x + 2$$</p>\n<p>$$3yx^2 + yx + 3y = 2x^2 - 3x + 2$$</p>\n<p>$x$ की घातों के अनुसार पदों को समूहित करने पर, हम $x$ में एक द्विघात समीकरण बनाते हैं:</p>\n<p>$$(3y - 2)x^2 + (y + 3)x + (3y - 2) = 0$$</p>\n<p>चूंकि $x$ एक वास्तविक संख्या है, इसलिए इस द्विघात समीकरण का विविक्तकर ($D$) शून्य से बड़ा या उसके बराबर होना चाहिए ($D \\geq 0$)।</p>\n<p>$$D = (y + 3)^2 - 4(3y - 2)(3y - 2) \\geq 0$$</p>\n<p>$$(y + 3)^2 - 4(3y - 2)^2 \\geq 0$$</p>\n<p>यह $a^2 - b^2 \\geq 0$ के रूप में है, जिसका गुणनखंड $(a-b)(a+b) \\geq 0$ के रूप में किया जा सकता है। यहाँ, $a = y+3$ और $b = 2(3y-2) = 6y-4$ है:</p>\n<p>$$[(y + 3) - (6y - 4)][(y + 3) + (6y - 4)] \\geq 0$$</p>\n<p>$$(-5y + 7)(7y - 1) \\geq 0$$</p>\n<p>इस असमिका को हल करने के लिए, हम $-1$ से गुणा कर सकते हैं (जिससे असमिका का चिह्न पलट जाता है):</p>\n<p>$$(5y - 7)(7y - 1) \\leq 0$$</p>\n<p>क्रांतिक बिंदु $y = \\frac{1}{7}$ और $y = \\frac{7}{5}$ हैं। असमिका के आधार पर, $y$ को इन दोनों मानों के बीच होना चाहिए:</p>\n<p>$$\\frac{1}{7} \\leq y \\leq \\frac{7}{5}$$</p>\n<p>इसका अर्थ है कि फलन का परिसर बंद अंतराल $\\left[ \\frac{1}{7}, \\frac{7}{5} \\right]$ है।</p>\n<p>चूंकि परिसर वास्तविक संख्याओं का एक छोटा उपसमुच्चय है और संपूर्ण सहप्रांत $\\mathbf{R}$ के बराबर नहीं है, इसलिए फलन आच्छादक नहीं है।</p>\n<p><strong>निष्कर्ष:</strong></p>\n<p>चूंकि $f(x)$ न तो एकैकी है और न ही आच्छादक, इसलिए सही कथन विकल्प D द्वारा दिया गया है।</p>\n<p>विकल्प D</p>"
              }
            },
            "section": [
              "chapter",
              "paper"
            ],
            "subject": "mathematics",
            "timeAllotted": 144000,
            "topic": "classification-of-functions",
            "type": "mcq",
            "year": 2026,
            "isOutOfSyllabus": false,
            "isBonus": false,
            "tags": [],
            "yearKey": "jee-main-2026-online-6th-april-evening-shift",
            "bookmark": {
              "en": {
                "title": "JEE Main 2026 (Online) 6th April Evening Shift",
                "subTitle": "Functions • Mathematics",
                "excerpt": "Let $f: \\mathbf{R} \\rightarrow \\mathbf{R}$ be defined as $f(x)=\\frac{2 x^2-3 x+2}{3 x^2+x+3}$. Then $f$ is :\n"
              },
              "hi": {
                "title": "JEE Main 2026 (Online) 6th April Evening Shift",
                "subTitle": "Functions • Mathematics",
                "excerpt": "माना $f: \\mathbf{R} \\rightarrow \\mathbf{R}, f(x)=\\frac{2 x^2-3 x+2}{3 x^2+x+3}$ द्वारा परिभाषित है। तो $f:$\n\n\n"
              }
            },
            "questionId": "mnsik7i8",
            "from": "pq"
          }
        ],
        "instructions": null
      },
      {
        "id": "01c75803-a8b5-4752-a3f7-bb73ea53a85d",
        "title": "MATHEMATICS : SECTION B",
        "description": null,
        "maxMarks": 20,
        "maxNegMarks": 5,
        "timeAllotted": 720000,
        "totalQuestions": 5,
        "optional": [],
        "questions": [
          {
            "question_id": "mnsik83x",
            "chapter": "limits-continuity-and-differentiability",
            "chapterGroup": "calculus",
            "country": "in",
            "difficulty": "medium",
            "exam": "jee-main",
            "examGroup": "jee",
            "languages": [
              "en",
              "hi"
            ],
            "marks": 4,
            "negMarks": 1,
            "paperId": "jee-main-2026-online-6th-april-evening-shift",
            "paperTitle": "JEE Main 2026 (Online) 6th April Evening Shift",
            "permalink": "plet-fxleftbeginarrayllx38---x0--x2-4-jee-main-mathematics-trigonometric-functions-and-equations-jdsxzsd74fnwg63l",
            "question": {
              "en": {
                "comprehension": null,
                "direction": null,
                "content": "<p>Let $f(x)=\\left\\{\\begin{array}{ll}x^3+8 ; & x<0, \\\\ x^2-4 ; & x \\geq 0,\\end{array}\\right.$ and $g(x)= \\begin{cases}(x-8)^{1 / 3} ; & x<0, \\\\ (x+4)^{1 / 2} ; & x \\geq 0 .\\end{cases}$</p>\n<p>Then the number of points, where the function $g \\circ f$ is discontinuous, is $\\_\\_\\_\\_$ .</p>",
                "options": [],
                "explanation": "<p>We need to find the points where the composite function $g \\circ f$ is discontinuous.</p>\n<p>That means we first find</p>\n<p>$$ (g \\circ f)(x)=g(f(x)). $$</p>\n<p>So we must see, for each value of $x$, which branch of $g$ will be used.</p>\n\n<h2>1. Given functions</h2>\n<p>$$ f(x)= \\begin{cases} x^3+8, & x<0,\\\\ x^2-4, & x\\ge 0 \\end{cases} $$</p>\n<p>and</p>\n<p>$$ g(x)= \\begin{cases} (x-8)^{1/3}, & x<0,\\\\ (x+4)^{1/2}, & x\\ge 0. \\end{cases} $$</p>\n<p>Now,</p>\n<p>$$ (g\\circ f)(x)=g(f(x)). $$</p>\n<p>The definition of $g$ depends on whether its input is negative or non-negative. So we must check the sign of $f(x)$.</p>\n\n<h2>2. Find where $f(x)<0$ and where $f(x)\\ge 0$</h2>\n<h3>Case 1: $x<0$</h3>\n<p>Then</p>\n<p>$$ f(x)=x^3+8. $$</p>\n<p>We check when this is negative:</p>\n<p>$$ x^3+8<0 \\implies x^3<-8 \\implies x<-2. $$</p>\n<p>So for $x<0$:</p>\n<ul>\n<li><p>if $x<-2$, then $f(x)<0$,</p></li>\n<li><p>if $-2\\le x<0$, then $f(x)\\ge 0$.</p></li>\n</ul>\n\n<h3>Case 2: $x\\ge 0$</h3>\n<p>Then</p>\n<p>$$ f(x)=x^2-4. $$</p>\n<p>We check when this is negative:</p>\n<p>$$ x^2-4<0 \\implies x^2<4 \\implies -2 < x < 2. $$</p>\n<p>But here $x\\ge 0$, so this becomes</p>\n<p>$$ 0\\le x<2. $$</p>\n<p>Thus for $x\\ge 0$:</p>\n<ul>\n<li><p>if $0\\le x<2$, then $f(x)<0$,</p></li>\n<li><p>if $x\\ge 2$, then $f(x)\\ge 0$.</p></li>\n</ul>\n\n<h2>3. Write $(g\\circ f)(x)$ piecewise</h2>\n<p>Now use the correct branch of $g$.</p>\n<h3>(i) When $x<-2$</h3>\n<p>Here $f(x)<0$, so use</p>\n<p>$$ g(y)=(y-8)^{1/3}. $$</p>\n<p>Thus</p>\n<p>$$ (g\\circ f)(x)=\\big((x^3+8)-8\\big)^{1/3}=(x^3)^{1/3}=x. $$</p>\n<p>So for $x<-2$,</p>\n<p>$$ (g\\circ f)(x)=x. $$</p>\n\n<h3>(ii) When $-2\\le x<0$</h3>\n<p>Here $f(x)\\ge 0$, so use</p>\n<p>$$ g(y)=\\sqrt{y+4}. $$</p>\n<p>Thus</p>\n<p>$$ (g\\circ f)(x)=\\sqrt{(x^3+8)+4}=\\sqrt{x^3+12}. $$</p>\n<p>So for $-2\\le x<0$,</p>\n<p>$$ (g\\circ f)(x)=\\sqrt{x^3+12}. $$</p>\n\n<h3>(iii) When $0\\le x<2$</h3>\n<p>Here $f(x)<0$, so use</p>\n<p>$$ g(y)=(y-8)^{1/3}. $$</p>\n<p>Thus</p>\n<p>$$ (g\\circ f)(x)=\\big((x^2-4)-8\\big)^{1/3}=(x^2-12)^{1/3}. $$</p>\n<p>So for $0\\le x<2$,</p>\n<p>$$ (g\\circ f)(x)=(x^2-12)^{1/3}. $$</p>\n\n<h3>(iv) When $x\\ge 2$</h3>\n<p>Here $f(x)\\ge 0$, so use</p>\n<p>$$ g(y)=\\sqrt{y+4}. $$</p>\n<p>Thus</p>\n<p>$$ (g\\circ f)(x)=\\sqrt{(x^2-4)+4}=\\sqrt{x^2}=x $$</p>\n<p>since $x\\ge 2$.</p>\n<p>So for $x\\ge 2$,</p>\n<p>$$ (g\\circ f)(x)=x. $$</p>\n\n<h2>4. Check continuity at possible boundary points</h2>\n<p>Each expression is continuous in its own interval. So we only check the joining points:</p>\n<p>$$ x=-2,\\quad x=0,\\quad x=2. $$</p>\n\n<h3>At $x=-2$</h3>\n<p>Left-hand limit:</p>\n<p>for $x<-2$, $(g\\circ f)(x)=x$, so</p>\n<p>$$ \\lim_{x\\to -2^-}(g\\circ f)(x)=-2. $$</p>\n<p>Right-hand limit:</p>\n<p>for $-2\\le x<0$, $(g\\circ f)(x)=\\sqrt{x^3+12}$, so</p>\n<p>$$ \\lim_{x\\to -2^+}(g\\circ f)(x)=\\sqrt{(-2)^3+12}=\\sqrt{4}=2. $$</p>\n<p>Since</p>\n<p>$$ -2\\ne 2, $$</p>\n<p>the function is discontinuous at $x=-2$.</p>\n\n<h3>At $x=0$</h3>\n<p>Left-hand limit:</p>\n<p>$$ \\lim_{x\\to 0^-}(g\\circ f)(x)=\\sqrt{0^3+12}=\\sqrt{12}. $$</p>\n<p>Right-hand limit:</p>\n<p>$$ \\lim_{x\\to 0^+}(g\\circ f)(x)=(0^2-12)^{1/3}=(-12)^{1/3}. $$</p>\n<p>These are not equal, so discontinuous at $x=0$.</p>\n\n<h3>At $x=2$</h3>\n<p>Left-hand limit:</p>\n<p>$$ \\lim_{x\\to 2^-}(g\\circ f)(x)=(2^2-12)^{1/3}=(-8)^{1/3}=-2. $$</p>\n<p>Right-hand limit:</p>\n<p>$$ \\lim_{x\\to 2^+}(g\\circ f)(x)=2. $$</p>\n<p>These are not equal, so discontinuous at $x=2$.</p>\n\n<h2>5. Conclusion</h2>\n<p>The function $g\\circ f$ is discontinuous at</p>\n<p>$$ x=-2,\\quad x=0,\\quad x=2. $$</p>\n<p>Hence, the number of points of discontinuity is</p>\n<p>$$ \\boxed{3}. $$</p>"
              },
              "hi": {
                "direction": null,
                "comprehension": null,
                "content": "<p>माना $f(x)=\\left\\{\\begin{array}{ll}x^3+8 ; & x<0, \\\\ x^2-4 ; & x \\geq 0,\\end{array}\\right.$ और $g(x)=\\left\\{\\begin{array}{ll}(x-8)^{1 / 3} ; & x<0, \\\\ (x+4)^{1 / 2} ; & x \\geq 0\\end{array}\\right.$ हैं। तो उन बिंदुओं, जिन पर फलन $g \\circ f$ असंतत है, की संख्या है $\\_\\_\\_\\_$</p>",
                "options": [],
                "explanation": "<p>हमें वे बिंदु ज्ञात करने हैं जहाँ संयुक्त फलन $g \\circ f$ असंतत है।</p>\n<p>इसका अर्थ है कि हम सबसे पहले ज्ञात करेंगे</p>\n<p>$$ (g \\circ f)(x)=g(f(x)). $$</p>\n<p>इसलिए हमें यह देखना होगा कि $x$ के प्रत्येक मान के लिए $g$ की कौन सी शाखा का उपयोग किया जाएगा।</p>\n\n<h2>1. दिए गए फलन</h2>\n<p>$$ f(x)= \\begin{cases} x^3+8, & x<0,\\\\ x^2-4, & x\\ge 0 \\end{cases} $$</p>\n<p>और</p>\n<p>$$ g(x)= \\begin{cases} (x-8)^{1/3}, & x<0,\\\\ (x+4)^{1/2}, & x\\ge 0. \\end{cases} $$</p>\n<p>अब,</p>\n<p>$$ (g\\circ f)(x)=g(f(x)). $$</p>\n<p>$g$ की परिभाषा इस बात पर निर्भर करती है कि इसका इनपुट ऋणात्मक है या अऋणात्मक। इसलिए हमें $f(x)$ के चिह्न की जाँच करनी होगी।</p>\n\n<h2>2. ज्ञात करें कि कहाँ $f(x)<0$ है और कहाँ $f(x)\\ge 0$ है</h2>\n<h3>स्थिति 1: $x<0$</h3>\n<p>तब</p>\n<p>$$ f(x)=x^3+8. $$</p>\n<p>हम जाँचते हैं कि यह कब ऋणात्मक है:</p>\n<p>$$ x^3+8<0 \\implies x^3<-8 \\implies x<-2. $$</p>\n<p>इसलिए $x<0$ के लिए:</p>\n<ul>\n<li><p>यदि $x<-2$ है, तब $f(x)<0$,</p></li>\n<li><p>यदि $-2\\le x<0$ है, तब $f(x)\\ge 0$.</p></li>\n</ul>\n\n<h3>स्थिति 2: $x\\ge 0$</h3>\n<p>तब</p>\n<p>$$ f(x)=x^2-4. $$</p>\n<p>हम जाँचते हैं कि यह कब ऋणात्मक है:</p>\n<p>$$ x^2-4<0 \\implies x^2<4 \\implies -2 < x < 2. $$</p>\n<p>लेकिन यहाँ $x\\ge 0$ है, इसलिए यह बन जाता है</p>\n<p>$$ 0\\le x<2. $$</p>\n<p>इस प्रकार $x\\ge 0$ के लिए:</p>\n<ul>\n<li><p>यदि $0\\le x<2$ है, तब $f(x)<0$,</p></li>\n<li><p>यदि $x\\ge 2$ है, तब $f(x)\\ge 0$.</p></li>\n</ul>\n\n<h2>3. $(g\\circ f)(x)$ को खंडशः (piecewise) लिखें</h2>\n<p>अब $g$ की सही शाखा का उपयोग करें।</p>\n<h3>(i) जब $x<-2$</h3>\n<p>यहाँ $f(x)<0$ है, इसलिए उपयोग करें</p>\n<p>$$ g(y)=(y-8)^{1/3}. $$</p>\n<p>इस प्रकार</p>\n<p>$$ (g\\circ f)(x)=\\big((x^3+8)-8\\big)^{1/3}=(x^3)^{1/3}=x. $$</p>\n<p>इसलिए $x<-2$ के लिए,</p>\n<p>$$ (g\\circ f)(x)=x. $$</p>\n\n<h3>(ii) जब $-2\\le x<0$</h3>\n<p>यहाँ $f(x)\\ge 0$ है, इसलिए उपयोग करें</p>\n<p>$$ g(y)=\\sqrt{y+4}. $$</p>\n<p>इस प्रकार</p>\n<p>$$ (g\\circ f)(x)=\\sqrt{(x^3+8)+4}=\\sqrt{x^3+12}. $$</p>\n<p>इसलिए $-2\\le x<0$ के लिए,</p>\n<p>$$ (g\\circ f)(x)=\\sqrt{x^3+12}. $$</p>\n\n<h3>(iii) जब $0\\le x<2$</h3>\n<p>यहाँ $f(x)<0$ है, इसलिए उपयोग करें</p>\n<p>$$ g(y)=(y-8)^{1/3}. $$</p>\n<p>इस प्रकार</p>\n<p>$$ (g\\circ f)(x)=\\big((x^2-4)-8\\big)^{1/3}=(x^2-12)^{1/3}. $$</p>\n<p>इसलिए $0\\le x<2$ के लिए,</p>\n<p>$$ (g\\circ f)(x)=(x^2-12)^{1/3}. $$</p>\n\n<h3>(iv) जब $x\\ge 2$</h3>\n<p>यहाँ $f(x)\\ge 0$ है, इसलिए उपयोग करें</p>\n<p>$$ g(y)=\\sqrt{y+4}. $$</p>\n<p>इस प्रकार</p>\n<p>$$ (g\\circ f)(x)=\\sqrt{(x^2-4)+4}=\\sqrt{x^2}=x $$</p>\n<p>चूँकि $x\\ge 2$ है।</p>\n<p>इसलिए $x\\ge 2$ के लिए,</p>\n<p>$$ (g\\circ f)(x)=x. $$</p>\n\n<h2>4. संभावित सीमा बिंदुओं (boundary points) पर सांतत्य (continuity) की जाँच करें</h2>\n<p>प्रत्येक व्यंजक अपने अंतराल में संतत है। इसलिए हम केवल जुड़ने वाले बिंदुओं पर जाँच करते हैं:</p>\n<p>$$ x=-2,\\quad x=0,\\quad x=2. $$</p>\n\n<h3>$x=-2$ पर</h3>\n<p>वाम-पक्ष सीमा (Left-hand limit):</p>\n<p>$x<-2$ के लिए, $(g\\circ f)(x)=x$, इसलिए</p>\n<p>$$ \\lim_{x\\to -2^-}(g\\circ f)(x)=-2. $$</p>\n<p>दक्षिण-पक्ष सीमा (Right-hand limit):</p>\n<p>$-2\\le x<0$ के लिए, $(g\\circ f)(x)=\\sqrt{x^3+12}$, इसलिए</p>\n<p>$$ \\lim_{x\\to -2^+}(g\\circ f)(x)=\\sqrt{(-2)^3+12}=\\sqrt{4}=2. $$</p>\n<p>चूँकि</p>\n<p>$$ -2\\ne 2, $$</p>\n<p>फलन $x=-2$ पर असंतत है।</p>\n\n<h3>$x=0$ पर</h3>\n<p>वाम-पक्ष सीमा:</p>\n<p>$$ \\lim_{x\\to 0^-}(g\\circ f)(x)=\\sqrt{0^3+12}=\\sqrt{12}. $$</p>\n<p>दक्षिण-पक्ष सीमा:</p>\n<p>$$ \\lim_{x\\to 0^+}(g\\circ f)(x)=(0^2-12)^{1/3}=(-12)^{1/3}. $$</p>\n<p>ये समान नहीं हैं, इसलिए $x=0$ पर असंतत है।</p>\n\n<h3>$x=2$ पर</h3>\n<p>वाम-पक्ष सीमा:</p>\n<p>$$ \\lim_{x\\to 2^-}(g\\circ f)(x)=(2^2-12)^{1/3}=(-8)^{1/3}=-2. $$</p>\n<p>दक्षिण-पक्ष सीमा:</p>\n<p>$$ \\lim_{x\\to 2^+}(g\\circ f)(x)=2. $$</p>\n<p>ये समान नहीं हैं, इसलिए $x=2$ पर असंतत है।</p>\n\n<h2>5. निष्कर्ष</h2>\n<p>फलन $g\\circ f$ निम्न पर असंतत है:</p>\n<p>$$ x=-2,\\quad x=0,\\quad x=2. $$</p>\n<p>अतः, असंततता के बिंदुओं की कुल संख्या है:</p>\n<p>$$ \\boxed{3}. $$</p>"
              }
            },
            "section": [
              "chapter",
              "paper"
            ],
            "subject": "mathematics",
            "timeAllotted": 144000,
            "topic": "continuity",
            "type": "integer",
            "year": 2026,
            "isOutOfSyllabus": false,
            "isBonus": false,
            "tags": [],
            "yearKey": "jee-main-2026-online-6th-april-evening-shift",
            "bookmark": {
              "en": {
                "title": "JEE Main 2026 (Online) 6th April Evening Shift",
                "subTitle": "Limits Continuity and Differentiability • Mathematics",
                "excerpt": "Let $f(x)=\\left\\{\\begin{array}{ll}x^3+8 ; & x<0, \\\\ x^2-4 ; & x \\geq 0,\\end{array}\\right.$ and $g(x)= \\begin{cases}(x-8)^{1 / 3} ; & x<0, \\\\ (x+4)^{1 / 2} ; & x \\geq 0 .\\end{cases}$\nThen the number of points, where the function $g \\circ f$ ..."
              },
              "hi": {
                "title": "JEE Main 2026 (Online) 6th April Evening Shift",
                "subTitle": "Limits Continuity and Differentiability • Mathematics",
                "excerpt": "माना $f(x)=\\left\\{\\begin{array}{ll}x^3+8 ; & x<0, \\\\ x^2-4 ; & x \\geq 0,\\end{array}\\right.$ और $g(x)=\\left\\{\\begin{array}{ll}(x-8)^{1 / 3} ; & x<0, \\\\ (x+4)^{1 / 2} ; & x \\geq 0\\end{array}\\right.$ हैं। तो उन बिंदुओं, जिन पर फलन $g \\circ f$ ..."
              }
            },
            "questionId": "mnsik83x",
            "from": "pq"
          },
          {
            "question_id": "mnsik83f",
            "chapter": "3d-geometry",
            "chapterGroup": "algebra",
            "country": "in",
            "difficulty": "hard",
            "exam": "jee-main",
            "examGroup": "jee",
            "languages": [
              "en",
              "hi"
            ],
            "marks": 4,
            "negMarks": 1,
            "paperId": "jee-main-2026-online-6th-april-evening-shift",
            "paperTitle": "JEE Main 2026 (Online) 6th April Evening Shift",
            "permalink": "plet-the-image-of-the-point-mathrmp0-50-in-the-li-jee-main-mathematics-trigonometric-functions-and-equations-yrvekmiivbnywoah",
            "question": {
              "en": {
                "comprehension": null,
                "direction": null,
                "content": "<p>Let the image of the point $\\mathrm{P}(0,-5,0)$ in the line $\\frac{x-1}{2}=\\frac{y}{1}=\\frac{z+1}{-2}$ be the point R and the image of the point $\\mathrm{Q}\\left(0, \\frac{-1}{2}, 0\\right)$ in the line $\\frac{x-1}{-1}=\\frac{y+9}{4}=\\frac{z+1}{1}$ be the point S . Then the square of the area of the parallelogram PQRS is $\\_\\_\\_\\_$ .</p>",
                "options": [],
                "explanation": "<p>The first line is $(1+2t,\\;t,\\;-1-2t)$ with direction $(2,1,-2)$. For the foot $M$ of the perpendicular from $P(0,-5,0)$:</p>\n<p>$$2(1+2t)+(t+5)-2(-1-2t)=0\\Rightarrow 9t+9=0\\Rightarrow t=-1$$</p>\n<p>So $M=(-1,-1,1)$ and $R=2M-P=(-2,3,2)$.</p>\n<p>The second line is $(1-u,\\;-9+4u,\\;-1+u)$ with direction $(-1,4,1)$. For the foot $N$ of the perpendicular from $Q\\left(0,-\\frac{1}{2},0\\right)$:</p>\n<p>$$-(1-u)+4\\left(4u-\\frac{17}{2}\\right)+(u-1)=0\\Rightarrow 18u-36=0\\Rightarrow u=2$$</p>\n<p>So $N=(-1,-1,1)$ and $S=2N-Q=\\left(-2,-\\dfrac{3}{2},2\\right)$.</p>\n<p>Now $\\overrightarrow{PQ}=\\left(0,\\dfrac{9}{2},0\\right)=\\overrightarrow{SR}$, so $PQRS$ is a parallelogram with adjacent sides $\\overrightarrow{PQ}$ and $\\overrightarrow{PS}=\\left(-2,\\dfrac{7}{2},2\\right)$.</p>\n<p>$$\\overrightarrow{PQ}\\times\\overrightarrow{PS}=\\begin{vmatrix}\\hat{i}&\\hat{j}&\\hat{k}\\\\0&\\frac{9}{2}&0\\\\-2&\\frac{7}{2}&2\\end{vmatrix}=9\\hat{i}+9\\hat{k}$$</p>\n<p>$$(\\text{Area})^2=|\\overrightarrow{PQ}\\times\\overrightarrow{PS}|^2=9^2+9^2=162$$</p>\n<p>Hence, the answer is 162.</p>"
              },
              "hi": {
                "direction": null,
                "comprehension": null,
                "content": "<p>माना रेखा $\\frac{x-1}{2}=\\frac{y}{1}=\\frac{z+1}{-2}$ में बिंदु $\\mathrm{P}(0,-5,0)$ का प्रतिबिंब बिंदु R है और रेखा $\\frac{x-1}{-1}=\\frac{y+9}{4}=\\frac{z+1}{1}$ में बिंदु $\\mathrm{Q}\\left(0, \\frac{-1}{2}, 0\\right)$ का प्रतिबिंब बिंदु S है । तो समांतर चतुर्भुज PQRS के क्षेत्रफल का वर्ग है $\\_\\_\\_\\_$</p>",
                "options": [],
                "explanation": "<p>पहली रेखा $(1+2t,\\;t,\\;-1-2t)$ है जिसकी दिक्-अनुपात $(2,1,-2)$ हैं। लंब का पाद $M$ ज्ञात करने के लिए, जो $P(0,-5,0)$ से डाला गया है :</p>\n<p>$$2(1+2t)+(t+5)-2(-1-2t)=0\\Rightarrow 9t+9=0\\Rightarrow t=-1$$</p>\n<p>अतः $M=(-1,-1,1)$ और $R=2M-P=(-2,3,2)$ है।</p>\n<p>दूसरी रेखा $(1-u,\\;-9+4u,\\;-1+u)$ है जिसकी दिक्-अनुपात $(-1,4,1)$ हैं। लंब का पाद $N$ ज्ञात करने के लिए, जो $Q\\left(0,-\\frac{1}{2},0\\right)$ से डाला गया है :</p>\n<p>$$-(1-u)+4\\left(4u-\\frac{17}{2}\\right)+(u-1)=0\\Rightarrow 18u-36=0\\Rightarrow u=2$$</p>\n<p>अतः $N=(-1,-1,1)$ और $S=2N-Q=\\left(-2,-\\dfrac{3}{2},2\\right)$ है।</p>\n<p>अब $\\overrightarrow{PQ}=\\left(0,\\dfrac{9}{2},0\\right)=\\overrightarrow{SR}$ है, इसलिए $PQRS$ एक समांतर चतुर्भुज है जिसकी आसन्न भुजाएँ $\\overrightarrow{PQ}$ और $\\overrightarrow{PS}=\\left(-2,\\dfrac{7}{2},2\\right)$ हैं।</p>\n<p>$$\\overrightarrow{PQ}\\times\\overrightarrow{PS}=\\begin{vmatrix}\\hat{i}&\\hat{j}&\\hat{k}\\\\0&\\frac{9}{2}&0\\\\-2&\\frac{7}{2}&2\\end{vmatrix}=9\\hat{i}+9\\hat{k}$$</p>\n<p>$$(\\text{Area})^2=|\\overrightarrow{PQ}\\times\\overrightarrow{PS}|^2=9^2+9^2=162$$</p>\n<p>अतः, उत्तर 162 है।</p>"
              }
            },
            "section": [
              "chapter",
              "paper"
            ],
            "subject": "mathematics",
            "timeAllotted": 144000,
            "topic": "lines-in-space",
            "type": "integer",
            "year": 2026,
            "isOutOfSyllabus": false,
            "isBonus": false,
            "tags": [],
            "yearKey": "jee-main-2026-online-6th-april-evening-shift",
            "bookmark": {
              "en": {
                "title": "JEE Main 2026 (Online) 6th April Evening Shift",
                "subTitle": "3d Geometry • Mathematics",
                "excerpt": "Let the image of the point $\\mathrm{P}(0,-5,0)$ in the line $\\frac{x-1}{2}=\\frac{y}{1}=\\frac{z+1}{-2}$ be the point R and the image of the point $\\mathrm{Q}\\left(0, \\frac{-1}{2}, 0\\right)$ in the line $\\frac{x-1}{-1}=\\frac{y+9}{4}=\\frac{z+1..."
              },
              "hi": {
                "title": "JEE Main 2026 (Online) 6th April Evening Shift",
                "subTitle": "3d Geometry • Mathematics",
                "excerpt": "माना रेखा $\\frac{x-1}{2}=\\frac{y}{1}=\\frac{z+1}{-2}$ में बिंदु $\\mathrm{P}(0,-5,0)$ का प्रतिबिंब बिंदु R है और रेखा $\\frac{x-1}{-1}=\\frac{y+9}{4}=\\frac{z+1}{1}$ में बिंदु $\\mathrm{Q}\\left(0, \\frac{-1}{2}, 0\\right)$ का प्रतिबिंब बिंदु S है ।..."
              }
            },
            "questionId": "mnsik83f",
            "from": "pq"
          },
          {
            "question_id": "mnsik82x",
            "chapter": "circle",
            "chapterGroup": "coordinate-geometry",
            "country": "in",
            "difficulty": "medium",
            "exam": "jee-main",
            "examGroup": "jee",
            "languages": [
              "en",
              "hi"
            ],
            "marks": 4,
            "negMarks": 1,
            "paperId": "jee-main-2026-online-6th-april-evening-shift",
            "paperTitle": "JEE Main 2026 (Online) 6th April Evening Shift",
            "permalink": "plet-the-line-x-y4-intersect-the-circle-mathrmcx-jee-main-mathematics-trigonometric-functions-and-equations-vhg7noznqug7kqz9",
            "question": {
              "en": {
                "comprehension": null,
                "direction": null,
                "content": "<p>Let the line $x-y=4$ intersect the circle $\\mathrm{C}:(x-4)^2+(y+3)^2=9$ at the points Q and R . If $\\mathrm{P}(\\alpha, \\beta)$ is a point on C such that $\\mathrm{PQ}=\\mathrm{PR}$, then $(6 \\alpha+8 \\beta)^2$ is equal to $\\_\\_\\_\\_$ .</p>",
                "options": [],
                "explanation": "<p>Since $PQ = PR$, the point $P$ must lie on the perpendicular bisector of the chord $QR$.</p>\n<p>Now, the points $Q$ and $R$ are the intersection points of the line</p>\n<p>$$ x-y=4 $$</p>\n<p>with the circle</p>\n<p>$$ (x-4)^2+(y+3)^2=9. $$</p>\n<p>So, $QR$ is a chord of the circle lying on the line $x-y=4$.</p>\n<p>For a circle, the perpendicular bisector of any chord passes through the centre.</p>\n<p>The centre of the circle is</p>\n<p>$$ (4,-3). $$</p>\n<p>The slope of the line $x-y=4$ is $1$, so the slope of the perpendicular bisector is $-1$.</p>\n<p>Hence the perpendicular bisector of chord $QR$ passing through $(4,-3)$ is</p>\n<p>$$ y+3=-1(x-4) $$</p>\n<p>$$ y+3=-x+4 $$</p>\n<p>$$ x+y=1. $$</p>\n<p>Therefore, point $P(\\alpha,\\beta)$ lies on both:</p>\n<ol>\n<li>the circle:</li>\n</ol>\n<p>$$ (\\alpha-4)^2+(\\beta+3)^2=9 $$</p>\n<ol start=\"2\">\n<li>the line:</li>\n</ol>\n<p>$$ \\alpha+\\beta=1. $$</p>\n<p>Now we need $(6\\alpha+8\\beta)^2$.</p>\n<p>Using $\\alpha+\\beta=1$, let</p>\n<p>$$ \\beta=1-\\alpha. $$</p>\n<p>Substitute into the circle:</p>\n<p>$$ (\\alpha-4)^2+((1-\\alpha)+3)^2=9 $$</p>\n<p>$$ (\\alpha-4)^2+(4-\\alpha)^2=9 $$</p>\n<p>Since $(4-\\alpha)^2=(\\alpha-4)^2$,</p>\n<p>$$ 2(\\alpha-4)^2=9 $$</p>\n<p>$$ (\\alpha-4)^2=\\frac{9}{2}. $$</p>\n<p>Now,</p>\n<p>$$ 6\\alpha+8\\beta=6\\alpha+8(1-\\alpha)=8-2\\alpha. $$</p>\n<p>So,</p>\n<p>$$ (6\\alpha+8\\beta)^2=(8-2\\alpha)^2=4(\\alpha-4)^2. $$</p>\n<p>Using $(\\alpha-4)^2=\\frac{9}{2}$,</p>\n<p>$$ (6\\alpha+8\\beta)^2=4\\cdot \\frac{9}{2}=18. $$</p>\n<p>Hence, the required value is</p>\n<p>$$ \\boxed{18}. $$</p>"
              },
              "hi": {
                "direction": null,
                "comprehension": null,
                "content": "<p>माना रेखा $x-y=4$, वृत्त $\\mathrm{C}:(x-4)^2+(y+3)^2=9$ को बिंदुओं Q और R पर प्रतिच्छेदित करती है । यदि C पर एक बिंदु $\\mathrm{P}(\\alpha, \\beta)$ इस प्रकार है कि $\\mathrm{PQ}=\\mathrm{PR}$ है, तो $(6 \\alpha+8 \\beta)^2$ बराबर है $\\_\\_\\_\\_$</p>",
                "options": [],
                "explanation": "<p>चूँकि $PQ = PR$ है, इसलिए बिंदु $P$ को जीवा $QR$ के लंब समद्विभाजक पर स्थित होना चाहिए।</p>\n<p>अब, बिंदु $Q$ और $R$ निम्नलिखित रेखा</p>\n<p>$$ x-y=4 $$</p>\n<p>और निम्नलिखित वृत्त के प्रतिच्छेद बिंदु हैं:</p>\n<p>$$ (x-4)^2+(y+3)^2=9. $$</p>\n<p>इसलिए, $QR$ वृत्त की एक जीवा है जो रेखा $x-y=4$ पर स्थित है।</p>\n<p>वृत्त के लिए, किसी भी जीवा का लंब समद्विभाजक उसके केंद्र से होकर गुजरता है।</p>\n<p>वृत्त का केंद्र है</p>\n<p>$$ (4,-3). $$</p>\n<p>रेखा $x-y=4$ की प्रवणता $1$ है, इसलिए लंब समद्विभाजक की प्रवणता $-1$ होगी।</p>\n<p>अतः $(4,-3)$ से होकर गुजरने वाले जीवा $QR$ के लंब समद्विभाजक का समीकरण है:</p>\n<p>$$ y+3=-1(x-4) $$</p>\n<p>$$ y+3=-x+4 $$</p>\n<p>$$ x+y=1. $$</p>\n<p>इसलिए, बिंदु $P(\\alpha,\\beta)$ इन दोनों पर स्थित है:</p>\n<ol>\n<li>वृत्त:</li>\n</ol>\n<p>$$ (\\alpha-4)^2+(\\beta+3)^2=9 $$</p>\n<ol start=\"2\">\n<li>रेखा:</li>\n</ol>\n<p>$$ \\alpha+\\beta=1. $$</p>\n<p>अब हमें $(6\\alpha+8\\beta)^2$ का मान ज्ञात करना है।</p>\n<p>$\\alpha+\\beta=1$ का उपयोग करते हुए, माना</p>\n<p>$$ \\beta=1-\\alpha. $$</p>\n<p>इसे वृत्त के समीकरण में प्रतिस्थापित करने पर:</p>\n<p>$$ (\\alpha-4)^2+((1-\\alpha)+3)^2=9 $$</p>\n<p>$$ (\\alpha-4)^2+(4-\\alpha)^2=9 $$</p>\n<p>चूँकि $(4-\\alpha)^2=(\\alpha-4)^2$ है,</p>\n<p>$$ 2(\\alpha-4)^2=9 $$</p>\n<p>$$ (\\alpha-4)^2=\\frac{9}{2}. $$</p>\n<p>अब,</p>\n<p>$$ 6\\alpha+8\\beta=6\\alpha+8(1-\\alpha)=8-2\\alpha. $$</p>\n<p>इसलिए,</p>\n<p>$$ (6\\alpha+8\\beta)^2=(8-2\\alpha)^2=4(\\alpha-4)^2. $$</p>\n<p>$(\\alpha-4)^2=\\frac{9}{2}$ का उपयोग करने पर,</p>\n<p>$$ (6\\alpha+8\\beta)^2=4\\cdot \\frac{9}{2}=18. $$</p>\n<p>अतः अभीष्ट मान है</p>\n<p>$$ \\boxed{18}. $$</p>"
              }
            },
            "section": [
              "chapter",
              "paper"
            ],
            "subject": "mathematics",
            "timeAllotted": 144000,
            "topic": "basic-theorems-of-a-circle",
            "type": "integer",
            "year": 2026,
            "isOutOfSyllabus": false,
            "isBonus": false,
            "tags": [],
            "yearKey": "jee-main-2026-online-6th-april-evening-shift",
            "bookmark": {
              "en": {
                "title": "JEE Main 2026 (Online) 6th April Evening Shift",
                "subTitle": "Circle • Mathematics",
                "excerpt": "Let the line $x-y=4$ intersect the circle $\\mathrm{C}:(x-4)^2+(y+3)^2=9$ at the points Q and R . If $\\mathrm{P}(\\alpha, \\beta)$ is a point on C such that $\\mathrm{PQ}=\\mathrm{PR}$, then $(6 \\alpha+8 \\beta)^2$ is equal to $\\_\\_\\_\\_$ ."
              },
              "hi": {
                "title": "JEE Main 2026 (Online) 6th April Evening Shift",
                "subTitle": "Circle • Mathematics",
                "excerpt": "माना रेखा $x-y=4$, वृत्त $\\mathrm{C}:(x-4)^2+(y+3)^2=9$ को बिंदुओं Q और R पर प्रतिच्छेदित करती है । यदि C पर एक बिंदु $\\mathrm{P}(\\alpha, \\beta)$ इस प्रकार है कि $\\mathrm{PQ}=\\mathrm{PR}$ है, तो $(6 \\alpha+8 \\beta)^2$ बराबर है $\\_\\_\\_\\_$"
              }
            },
            "questionId": "mnsik82x",
            "from": "pq"
          },
          {
            "question_id": "mnsik82i",
            "chapter": "binomial-theorem",
            "chapterGroup": "algebra",
            "country": "in",
            "difficulty": "hard",
            "exam": "jee-main",
            "examGroup": "jee",
            "languages": [
              "en",
              "hi"
            ],
            "marks": 4,
            "negMarks": 1,
            "paperId": "jee-main-2026-online-6th-april-evening-shift",
            "paperTitle": "JEE Main 2026 (Online) 6th April Evening Shift",
            "permalink": "pif-left1-x3right10summathrmr010-mat-jee-main-mathematics-trigonometric-functions-and-equations-axzzayqup2icwymk",
            "question": {
              "en": {
                "comprehension": null,
                "direction": null,
                "content": "<p>If $\\left(1-x^3\\right)^{10}=\\sum\\limits_{\\mathrm{r}=0}^{10} \\mathrm{a}_{\\mathrm{r}} x^{\\mathrm{r}}(1-x)^{30-2 \\mathrm{r}}$, then $\\frac{9 \\mathrm{a}_9}{\\mathrm{a}_{10}}$ is equal to $\\_\\_\\_\\_$ .</p>",
                "options": [],
                "explanation": "<p>Since $1-x^3=(1-x)(1+x+x^2)$ and $1+x+x^2=(1-x)^2+3x$,</p>\n<p>$$(1-x^3)^{10}=(1-x)^{10}\\left[(1-x)^2+3x\\right]^{10}.$$</p>\n<p>By the binomial theorem,</p>\n<p>$$\\left[(1-x)^2+3x\\right]^{10}=\\sum\\limits_{r=0}^{10}{}^{10}C_r\\,(3x)^r(1-x)^{20-2r},$$</p>\n<p>so</p>\n<p>$$(1-x^3)^{10}=\\sum\\limits_{r=0}^{10}{}^{10}C_r\\,3^r\\,x^r(1-x)^{30-2r}.$$</p>\n<p>Comparing with the given sum, $a_r={}^{10}C_r\\,3^r$, so $a_9=10\\times3^9$ and $a_{10}=3^{10}$.</p>\n<p>$$\\frac{9a_9}{a_{10}}=\\frac{9\\times10\\times3^9}{3^{10}}=30$$</p>\n<p>Hence, the answer is 30.</p>"
              },
              "hi": {
                "direction": null,
                "comprehension": null,
                "content": "<p>$$ \\text { यदि }\\left(1-x^3\\right)^{10}=\\sum_{\\mathrm{r}=0}^{10} \\mathrm{a}_{\\mathrm{r}} x^{\\mathrm{r}}(1-x)^{30-2 \\mathrm{r}} \\text { है, तो } \\frac{9 \\mathrm{a}_9}{\\mathrm{a}_{10}} \\text { बराबर है } $$</p>",
                "options": [],
                "explanation": "<p>चूँकि $1-x^3=(1-x)(1+x+x^2)$ और $1+x+x^2=(1-x)^2+3x$ है,</p>\n<p>$$(1-x^3)^{10}=(1-x)^{10}\\left[(1-x)^2+3x\\right]^{10}.$$</p>\n<p>द्विपद प्रमेय से,</p>\n<p>$$\\left[(1-x)^2+3x\\right]^{10}=\\sum\\limits_{r=0}^{10}{}^{10}C_r\\,(3x)^r(1-x)^{20-2r},$$</p>\n<p>इसलिए</p>\n<p>$$(1-x^3)^{10}=\\sum\\limits_{r=0}^{10}{}^{10}C_r\\,3^r\\,x^r(1-x)^{30-2r}.$$</p>\n<p>दिए गए योग से तुलना करने पर, $a_r={}^{10}C_r\\,3^r$, अतः $a_9=10\\times3^9$ और $a_{10}=3^{10}$ है।</p>\n<p>$$\\frac{9a_9}{a_{10}}=\\frac{9\\times10\\times3^9}{3^{10}}=30$$</p>\n<p>अतः, उत्तर 30 है।</p>"
              }
            },
            "section": [
              "chapter",
              "paper"
            ],
            "subject": "mathematics",
            "timeAllotted": 144000,
            "topic": "general-term",
            "type": "integer",
            "year": 2026,
            "isOutOfSyllabus": false,
            "isBonus": false,
            "tags": [],
            "yearKey": "jee-main-2026-online-6th-april-evening-shift",
            "bookmark": {
              "en": {
                "title": "JEE Main 2026 (Online) 6th April Evening Shift",
                "subTitle": "Binomial Theorem • Mathematics",
                "excerpt": "If $\\left(1-x^3\\right)^{10}=\\sum\\limits_{\\mathrm{r}=0}^{10} \\mathrm{a}_{\\mathrm{r}} x^{\\mathrm{r}}(1-x)^{30-2 \\mathrm{r}}$, then $\\frac{9 \\mathrm{a}_9}{\\mathrm{a}_{10}}$ is equal to $\\_\\_\\_\\_$ ."
              },
              "hi": {
                "title": "JEE Main 2026 (Online) 6th April Evening Shift",
                "subTitle": "Binomial Theorem • Mathematics",
                "excerpt": "$$ \\text { यदि }\\left(1-x^3\\right)^{10}=\\sum_{\\mathrm{r}=0}^{10} \\mathrm{a}_{\\mathrm{r}} x^{\\mathrm{r}}(1-x)^{30-2 \\mathrm{r}} \\text { है, तो } \\frac{9 \\mathrm{a}_9}{\\mathrm{a}_{10}} \\text { बराबर है } $$"
              }
            },
            "questionId": "mnsik82i",
            "from": "pq"
          },
          {
            "question_id": "mnsik81y",
            "chapter": "sets-and-relations",
            "chapterGroup": "algebra",
            "country": "in",
            "difficulty": "hard",
            "exam": "jee-main",
            "examGroup": "jee",
            "languages": [
              "en",
              "hi"
            ],
            "marks": 4,
            "negMarks": 1,
            "paperId": "jee-main-2026-online-6th-april-evening-shift",
            "paperTitle": "JEE Main 2026 (Online) 6th April Evening Shift",
            "permalink": "plet-mathrmrleftx-y-in-mathbfn-times-math-jee-main-mathematics-trigonometric-functions-and-equations-vjaz3gt2aoi2xwe3",
            "question": {
              "en": {
                "comprehension": null,
                "direction": null,
                "content": "<p>Let $\\mathrm{R}=\\left\\{(x, y) \\in \\mathbf{N} \\times \\mathbf{N}: \\log _{\\mathrm{e}}(x+y) \\leq 2\\right\\}$. Then the minimum number of elements, required to be added in $R$ to make it a transitive relation, is $\\_\\_\\_\\_$ .</p>",
                "options": [],
                "explanation": "<p>Since $\\ln(x+y)\\le 2 \\iff x+y\\le e^2\\approx 7.39$ and $x, y$ are natural numbers, $R=\\{(x,y)\\in\\mathbb{N}\\times\\mathbb{N}: x+y\\le 7\\}$.</p>\n<p>For $x=1,2,3,4,5,6$ the admissible values of $y$ number $6,5,4,3,2,1$, so $n(R)=21$, and every element of $R$ has both entries in $\\{1,2,\\dots,6\\}$.</p>\n<p>$(a,1)\\in R$ for every $a\\le 6$ and $(1,c)\\in R$ for every $c\\le 6$, so transitivity forces $(a,c)$ for all $a, c\\in\\{1,2,\\dots,6\\}$. Any transitive relation containing $R$ therefore contains all $6\\times 6=36$ pairs of $\\{1,2,\\dots,6\\}\\times\\{1,2,\\dots,6\\}$.</p>\n<p>This set of 36 pairs is itself transitive and contains $R$, so it is the smallest transitive relation containing $R$.</p>\n<p>Minimum number of elements to be added $=36-21=15$.</p>\n<p>Hence, the answer is 15.</p>"
              },
              "hi": {
                "direction": null,
                "comprehension": null,
                "content": "<p>माना $\\mathrm{R}=\\left\\{(x, y) \\in \\mathbf{N} \\times \\mathbf{N}: \\log _{\\mathrm{e}}(x+y) \\leq 2\\right\\}$ है। तो R को एक संक्रामक संबंध बनाने के लिए इसमें जोड़े जाने वाले आवश्यक अवयवों की न्यूनतम संख्या है $\\_\\_\\_\\_$</p>",
                "options": [],
                "explanation": "<p>क्योंकि $\\ln(x+y)\\le 2 \\iff x+y\\le e^2\\approx 7.39$ है और $x, y$ प्राकृत संख्याएँ हैं, इसलिए $R=\\{(x,y)\\in\\mathbb{N}\\times\\mathbb{N}: x+y\\le 7\\}$।</p>\n<p>$x=1,2,3,4,5,6$ के लिए $y$ के स्वीकार्य मानों की संख्या क्रमशः $6,5,4,3,2,1$ है, अतः $n(R)=21$ है, और $R$ के प्रत्येक अवयव की दोनों प्रविष्टियाँ $\\{1,2,\\dots,6\\}$ में हैं।</p>\n<p>$(a,1)\\in R$ है, जहाँ $a\\le 6$ कोई भी हो, और $(1,c)\\in R$ है, जहाँ $c\\le 6$ कोई भी हो, इसलिए संक्रामकता के कारण $(a,c)$ आवश्यक है, सभी $a, c\\in\\{1,2,\\dots,6\\}$ के लिए। अतः $R$ को अंतर्विष्ट करने वाले किसी भी संक्रामक संबंध में सभी $6\\times 6=36$ युग्म होंगे, जो $\\{1,2,\\dots,6\\}\\times\\{1,2,\\dots,6\\}$ के हैं।</p>\n<p>यह 36 युग्मों का समुच्चय स्वयं संक्रामक है और $R$ को अंतर्विष्ट करता है, इसलिए यही $R$ को अंतर्विष्ट करने वाला सबसे छोटा संक्रामक संबंध है।</p>\n<p>जोड़े जाने वाले अवयवों की न्यूनतम संख्या $=36-21=15$।</p>\n<p>अतः, उत्तर 15 है।</p>"
              }
            },
            "section": [
              "chapter",
              "paper"
            ],
            "subject": "mathematics",
            "timeAllotted": 144000,
            "topic": "symmetric-transitive-and-reflexive-properties",
            "type": "integer",
            "year": 2026,
            "isOutOfSyllabus": false,
            "isBonus": false,
            "tags": [],
            "yearKey": "jee-main-2026-online-6th-april-evening-shift",
            "bookmark": {
              "en": {
                "title": "JEE Main 2026 (Online) 6th April Evening Shift",
                "subTitle": "Sets and Relations • Mathematics",
                "excerpt": "Let $\\mathrm{R}=\\left\\{(x, y) \\in \\mathbf{N} \\times \\mathbf{N}: \\log _{\\mathrm{e}}(x+y) \\leq 2\\right\\}$. Then the minimum number of elements, required to be added in $R$ to make it a transitive relation, is $\\_\\_\\_\\_$ ."
              },
              "hi": {
                "title": "JEE Main 2026 (Online) 6th April Evening Shift",
                "subTitle": "Sets and Relations • Mathematics",
                "excerpt": "माना $\\mathrm{R}=\\left\\{(x, y) \\in \\mathbf{N} \\times \\mathbf{N}: \\log _{\\mathrm{e}}(x+y) \\leq 2\\right\\}$ है। तो R को एक संक्रामक संबंध बनाने के लिए इसमें जोड़े जाने वाले आवश्यक अवयवों की न्यूनतम संख्या है $\\_\\_\\_\\_$"
              }
            },
            "questionId": "mnsik81y",
            "from": "pq"
          }
        ],
        "instructions": null
      },
      {
        "id": "af2400c5-b24f-4d53-90b8-8718ed58f10c",
        "title": "PHYSICS : SECTION A",
        "description": null,
        "maxMarks": 80,
        "maxNegMarks": 20,
        "timeAllotted": 2880000,
        "totalQuestions": 20,
        "optional": [],
        "questions": [
          {
            "question_id": "mnsik8ml",
            "chapter": "wave-optics",
            "chapterGroup": "optics",
            "country": "in",
            "difficulty": "medium",
            "exam": "jee-main",
            "examGroup": "jee",
            "languages": [
              "en",
              "hi"
            ],
            "marks": 4,
            "negMarks": 1,
            "paperId": "jee-main-2026-online-6th-april-evening-shift",
            "paperTitle": "JEE Main 2026 (Online) 6th April Evening Shift",
            "permalink": "pin-a-young-double-slit-experiment-the-wavelength-of-inci-jee-main-physics-units-and-measurements-l0cnzk8jyrmac4fi",
            "question": {
              "en": {
                "comprehension": null,
                "direction": null,
                "content": "<p>In a Young double slit experiment, the wavelength of incident light is $6000 \\mathop {\\rm{A}}\\limits^{\\rm{o}}$, the separation between slits $S_1$ and $S_2$ is 5 cm and the distance between slits plane and screen is 50 cm , as shown in the figure below. If the resultant intensity at $P$ is equal to the intensity due to individual slits, the path difference between interfering waves is $\\_\\_\\_\\_$ Å.</p><img alt=\"JEE Main 2026 (Online) 6th April Evening Shift Physics - Wave Optics Question 24 English\" src=\"https://app-content.cdn.examgoal.net/fly/@width/image/6y3zli1mnt2zskx/683291c4-7f8c-4caf-ad11-a04f8623fb0a/d1cd8e10-34f4-11f1-a0ba-554d230e3732/file-6y3zli1mnt2zsky.png?format=png\" data-orsrc=\"https://app-content.cdn.examgoal.net/image/6y3zli1mnt2zskx/683291c4-7f8c-4caf-ad11-a04f8623fb0a/d1cd8e10-34f4-11f1-a0ba-554d230e3732/file-6y3zli1mnt2zsky.png\" loading=\"lazy\" style=\"max-width:100%;height:auto;display:block;margin:0 auto;max-height:40vh;vertical-align:baseline\">\n",
                "options": [
                  {
                    "identifier": "A",
                    "content": "<p>4000</p>\n"
                  },
                  {
                    "identifier": "B",
                    "content": "<p>3000</p>\n"
                  },
                  {
                    "identifier": "C",
                    "content": "<p>2000</p>\n"
                  },
                  {
                    "identifier": "D",
                    "content": "<p>1000</p>"
                  }
                ],
                "explanation": "<p>Let $I_0$ be the intensity due to each slit. At $P$, with phase difference $\\phi$, the resultant intensity is</p>\n<p>$$I = I_0 + I_0 + 2\\sqrt{I_0 I_0}\\cos\\phi = 2I_0(1 + \\cos\\phi)$$</p>\n<p>Setting $I = I_0$ gives $1 + \\cos\\phi = \\dfrac{1}{2}$, so $\\cos\\phi = -\\dfrac{1}{2}$.</p>\n<p>For the first such position, nearest to the central point $O'$, $\\phi = \\dfrac{2\\pi}{3}$.</p>\n<p>The path difference is $\\Delta x = \\dfrac{\\lambda}{2\\pi}\\phi = \\dfrac{\\lambda}{3} = \\dfrac{6000}{3}\\ \\text{Å} = 2000\\ \\text{Å}$.</p>\n<p>Hence, the correct option is (C).</p>"
              },
              "hi": {
                "direction": null,
                "comprehension": null,
                "content": "<p>नीचे दिए गए चित्रानुसार, यंग के एक द्विझिरी प्रयोग में, आपतित प्रकाश की तंरगदैर्घ्य $6000 \\mathop {\\rm{A}}\\limits^{\\rm{o}}, S_1$ तथा $S_2$ का पार्थक्य 5 cm , द्विझिरी के तल तथा परदे के बीच की दूरी 50 cm हैं। यदि अलग अलग झिरियों पर तीव्रता $P$ पर परिणामी तीव्रता के बराबर है, तो व्यतिकारी तरंगों के बीच पथान्तर $\\_\\_\\_\\_$ $\\mathop {\\rm{A}}\\limits^{\\rm{o}}$ है।</p><img alt=\"JEE Main 2026 (Online) 6th April Evening Shift Physics - Wave Optics Question 24 Hindi\" src=\"https://app-content.cdn.examgoal.net/fly/@width/image/6y3zli1mnt2zskx/683291c4-7f8c-4caf-ad11-a04f8623fb0a/d1cd8e10-34f4-11f1-a0ba-554d230e3732/file-6y3zli1mnt2zsky.png?format=png\" data-orsrc=\"https://app-content.cdn.examgoal.net/image/6y3zli1mnt2zskx/683291c4-7f8c-4caf-ad11-a04f8623fb0a/d1cd8e10-34f4-11f1-a0ba-554d230e3732/file-6y3zli1mnt2zsky.png\" loading=\"lazy\" style=\"max-width:100%;height:auto;display:block;margin:0 auto;max-height:40vh;vertical-align:baseline\">\n\n\n",
                "options": [
                  {
                    "identifier": "A",
                    "content": "<p>4000</p>\n"
                  },
                  {
                    "identifier": "B",
                    "content": "<p>3000</p>\n"
                  },
                  {
                    "identifier": "C",
                    "content": "<p>2000</p>\n"
                  },
                  {
                    "identifier": "D",
                    "content": "<p>1000</p>"
                  }
                ],
                "explanation": "<p>माना प्रत्येक झिरी के कारण तीव्रता $I_0$ है। $P$ पर कलांतर $\\phi$ होने पर परिणामी तीव्रता है</p>\n<p>$$I = I_0 + I_0 + 2\\sqrt{I_0 I_0}\\cos\\phi = 2I_0(1 + \\cos\\phi)$$</p>\n<p>$I = I_0$ रखने पर $1 + \\cos\\phi = \\dfrac{1}{2}$ प्राप्त होता है, अतः $\\cos\\phi = -\\dfrac{1}{2}$।</p>\n<p>केंद्रीय बिंदु $O'$ के निकटतम ऐसी पहली स्थिति के लिए $\\phi = \\dfrac{2\\pi}{3}$।</p>\n<p>पथांतर $\\Delta x = \\dfrac{\\lambda}{2\\pi}\\phi = \\dfrac{\\lambda}{3} = \\dfrac{6000}{3}\\ \\text{Å} = 2000\\ \\text{Å}$ है।</p>\n<p>अतः, सही विकल्प (C) है।</p>"
              }
            },
            "section": [
              "chapter",
              "paper"
            ],
            "subject": "physics",
            "timeAllotted": 144000,
            "topic": "huygens-principle-and-interference-of-light",
            "type": "mcq",
            "year": 2026,
            "isOutOfSyllabus": false,
            "isBonus": false,
            "yearKey": "jee-main-2026-online-6th-april-evening-shift",
            "bookmark": {
              "en": {
                "title": "JEE Main 2026 (Online) 6th April Evening Shift",
                "subTitle": "Wave Optics • Physics",
                "excerpt": "In a Young double slit experiment, the wavelength of incident light is $6000 \\mathop {\\rm{A}}\\limits^{\\rm{o}}$, the separation between slits $S_1$ and $S_2$ is 5 cm and the distance between slits plane and screen is 50 cm , as shown in the ..."
              },
              "hi": {
                "title": "JEE Main 2026 (Online) 6th April Evening Shift",
                "subTitle": "Wave Optics • Physics",
                "excerpt": "नीचे दिए गए चित्रानुसार, यंग के एक द्विझिरी प्रयोग में, आपतित प्रकाश की तंरगदैर्घ्य $6000 \\mathop {\\rm{A}}\\limits^{\\rm{o}}, S_1$ तथा $S_2$ का पार्थक्य 5 cm , द्विझिरी के तल तथा परदे के बीच की दूरी 50 cm हैं। यदि अलग अलग झिरियों पर तीव्रता $..."
              }
            },
            "questionId": "mnsik8ml",
            "from": "pq"
          },
          {
            "question_id": "mnsik8ln",
            "chapter": "laws-of-motion",
            "chapterGroup": "mechanics",
            "country": "in",
            "difficulty": "easy",
            "exam": "jee-main",
            "examGroup": "jee",
            "languages": [
              "en",
              "hi"
            ],
            "marks": 4,
            "negMarks": 1,
            "paperId": "jee-main-2026-online-6th-april-evening-shift",
            "paperTitle": "JEE Main 2026 (Online) 6th April Evening Shift",
            "permalink": "pthe-velocity-at-which-6-kg-mass-shown-in-figure-strikes-jee-main-physics-units-and-measurements-1zov0i2ldtrcrzpr",
            "question": {
              "en": {
                "comprehension": null,
                "direction": null,
                "content": "<p>The velocity at which 6 kg mass (shown in figure) strikes the ground when it is released from a height of 6 m above the ground is $\\_\\_\\_\\_$ $\\mathrm{m} / \\mathrm{s}$. Assume pulley is massless and string is light and inextensible. (Take $\\mathrm{g}=10 \\mathrm{~m} / \\mathrm{s}^2$ )</p><img alt=\"JEE Main 2026 (Online) 6th April Evening Shift Physics - Laws of Motion Question 18 English\" src=\"https://app-content.cdn.examgoal.net/fly/@width/image/6y3zli1mo4fpv2y/9e0021cb-81a5-42b5-9355-64909243bdc1/33773fa0-3b33-11f1-8c42-c7a7a182458c/file-6y3zli1mo4fpv2z.webp?format=png\" data-orsrc=\"https://app-content.cdn.examgoal.net/image/6y3zli1mo4fpv2y/9e0021cb-81a5-42b5-9355-64909243bdc1/33773fa0-3b33-11f1-8c42-c7a7a182458c/file-6y3zli1mo4fpv2z.webp\" loading=\"lazy\" style=\"max-width:100%;height:auto;display:block;margin:0 auto;max-height:40vh;vertical-align:baseline\">",
                "options": [
                  {
                    "identifier": "A",
                    "content": "<p>7.74</p>\n"
                  },
                  {
                    "identifier": "B",
                    "content": "<p>7.20</p>\n"
                  },
                  {
                    "identifier": "C",
                    "content": "<p>6.55</p>\n"
                  },
                  {
                    "identifier": "D",
                    "content": "<p>4.50</p>"
                  }
                ],
                "explanation": "<p>For the 6 kg mass $(\\mathrm{M})$ moving down and the 2 kg mass $(\\mathrm{m})$ moving up, let the acceleration of system is a and tension in the string is T .</p>\n<p><img alt=\"JEE Main 2026 (Online) 6th April Evening Shift Physics - Laws of Motion Question 18 English Explanation\" src=\"https://app-content.cdn.examgoal.net/fly/@width/image/6y3zli1mo4fsjo3/b6cdbb8d-e127-4293-af9a-524a2e1fc9bc/7e13be30-3b33-11f1-8c42-c7a7a182458c/file-6y3zli1mo4fsjo4.webp?format=webp\" data-orsrc=\"https://app-content.cdn.examgoal.net/image/6y3zli1mo4fsjo3/b6cdbb8d-e127-4293-af9a-524a2e1fc9bc/7e13be30-3b33-11f1-8c42-c7a7a182458c/file-6y3zli1mo4fsjo4.webp\" loading=\"lazy\" style=\"max-width:100%;height:auto;display:block;margin:0 auto;max-height:40vh;vertical-align:baseline\"></p>\n<p>Using Newton's second law ( $\\mathrm{F}=\\mathrm{ma}$ ) of motion for M</p>\n<p>$$\\mathrm{Mg}-\\mathrm{T}=\\mathrm{Ma} \\ldots (i) $$</p>\n<p>For m ,</p>\n<p>$$ \\mathrm{T}-\\mathrm{mg}=\\mathrm{ma} \\ldots (ii)$$</p>\n<p>Adding the two equations :</p>\n<p>$$ (M-m) g=(M+m) a $$</p>\n<p>$$\\Rightarrow $$ $$ a=\\frac{(M-m)}{M+m} g $$</p>\n<p>Substituting $\\mathrm{M}=6, \\mathrm{~m}=2$, and $\\mathrm{g}=10$ :</p>\n<p>$$ \\mathrm{a}=\\frac{6-2}{6+2} \\times 10=\\frac{4}{8} \\times 10=5 \\mathrm{~m} / \\mathrm{s}^2 $$</p>\n<p>Using the kinematic equation for constant acceleration, starting from rest ( $u=0$ ) :</p>\n<p> $$ \\mathrm{v}^2=\\mathrm{u}^2+2 \\mathrm{as} $$</p>\n<p>$$\\Rightarrow $$ $$ \\mathrm{v}=\\sqrt{2 \\mathrm{as}} $$</p>\n<p>Where s is the height $\\mathrm{h}=6 \\mathrm{~m}$.</p>\n<p>$$ v=\\sqrt{2 \\times 5 \\times 6} $$</p>\n<p>$$\\Rightarrow $$ $$ \\mathrm{v}=\\sqrt{60} \\approx 7.745 \\mathrm{~m} / \\mathrm{s} $$</p>\n<p>Therefore, the velocity is approximately $7.74 \\mathrm{~m} / \\mathrm{s}$. </p>\n<p>The correct option is (A).</p>"
              },
              "hi": {
                "direction": null,
                "comprehension": null,
                "content": "<p>भूतल से 6 m की ऊँचाई से छोड़े जाने पर वह वेग जिस पर 6 kg का द्रव्यमान (चित्र में दर्शाया गया) भूतल से आघात करता है, $\\_\\_\\_\\_$ $\\mathrm{m} / \\mathrm{s}$ है। मान लीजिए कि घिरनी द्रव्यमानरहित है तथा डोरी हल्की तथा अतान्य है। $\\left(\\mathrm{g}=10 \\mathrm{~m} / \\mathrm{s}^2\\right.$ लीजिए)</p><img alt=\"JEE Main 2026 (Online) 6th April Evening Shift Physics - Laws of Motion Question 18 Hindi\" src=\"https://app-content.cdn.examgoal.net/fly/@width/image/6y3zli1mo4fpv2y/9e0021cb-81a5-42b5-9355-64909243bdc1/33773fa0-3b33-11f1-8c42-c7a7a182458c/file-6y3zli1mo4fpv2z.webp?format=png\" data-orsrc=\"https://app-content.cdn.examgoal.net/image/6y3zli1mo4fpv2y/9e0021cb-81a5-42b5-9355-64909243bdc1/33773fa0-3b33-11f1-8c42-c7a7a182458c/file-6y3zli1mo4fpv2z.webp\" loading=\"lazy\" style=\"max-width:100%;height:auto;display:block;margin:0 auto;max-height:40vh;vertical-align:baseline\">",
                "options": [
                  {
                    "identifier": "A",
                    "content": "<p>7.74</p>\n"
                  },
                  {
                    "identifier": "B",
                    "content": "<p>7.20</p>\n"
                  },
                  {
                    "identifier": "C",
                    "content": "<p>6.55</p>\n"
                  },
                  {
                    "identifier": "D",
                    "content": "<p>4.50</p>"
                  }
                ],
                "explanation": "<p>नीचे जा रहे 6 kg द्रव्यमान $(\\mathrm{M})$ और ऊपर जा रहे 2 kg द्रव्यमान $(\\mathrm{m})$ के लिए, माना निकाय का त्वरण a है और डोरी में तनाव T है।</p><p><img alt=\"JEE Main 2026 (Online) 6th April Evening Shift Physics - Laws of Motion Question 18 Hindi Explanation\" src=\"https://app-content.cdn.examgoal.net/fly/@width/image/6y3zli1mo4fsjo3/b6cdbb8d-e127-4293-af9a-524a2e1fc9bc/7e13be30-3b33-11f1-8c42-c7a7a182458c/file-6y3zli1mo4fsjo4.webp?format=webp\" data-orsrc=\"https://app-content.cdn.examgoal.net/image/6y3zli1mo4fsjo3/b6cdbb8d-e127-4293-af9a-524a2e1fc9bc/7e13be30-3b33-11f1-8c42-c7a7a182458c/file-6y3zli1mo4fsjo4.webp\" loading=\"lazy\" style=\"max-width:100%;height:auto;display:block;margin:0 auto;max-height:40vh;vertical-align:baseline\"></p><p>M के लिए न्यूटन के गति के दूसरे नियम ( $\\mathrm{F}=\\mathrm{ma}$ ) का उपयोग करने पर</p><p>$$\\mathrm{Mg}-\\mathrm{T}=\\mathrm{Ma} \\ldots (i) $$</p><p>m के लिए,</p><p>$$ \\mathrm{T}-\\mathrm{mg}=\\mathrm{ma} \\ldots (ii)$$</p><p>दोनों समीकरणों को जोड़ने पर :</p><p>$$ (M-m) g=(M+m) a $$</p><p>$$\\Rightarrow $$ $$ a=\\frac{(M-m)}{M+m} g $$</p><p>$\\mathrm{M}=6, \\mathrm{~m}=2$, और $\\mathrm{g}=10$ प्रतिस्थापित करने पर :</p><p>$$ \\mathrm{a}=\\frac{6-2}{6+2} \\times 10=\\frac{4}{8} \\times 10=5 \\mathrm{~m} / \\mathrm{s}^2 $$</p><p>विरामावस्था ( $u=0$ ) से शुरू करते हुए, नियत त्वरण के लिए गति के समीकरण का उपयोग करने पर :</p><p> $$ \\mathrm{v}^2=\\mathrm{u}^2+2 \\mathrm{as} $$</p><p>$$\\Rightarrow $$ $$ \\mathrm{v}=\\sqrt{2 \\mathrm{as}} $$</p><p>जहाँ s ऊँचाई $\\mathrm{h}=6 \\mathrm{~m}$ है।</p><p>$$ v=\\sqrt{2 \\times 5 \\times 6} $$</p><p>$$\\Rightarrow $$ $$ \\mathrm{v}=\\sqrt{60} \\approx 7.745 \\mathrm{~m} / \\mathrm{s} $$</p><p>इसलिए, वेग लगभग $7.74 \\mathrm{~m} / \\mathrm{s}$ है। </p><p>सही विकल्प (A) है।</p>"
              }
            },
            "section": [
              "chapter",
              "paper"
            ],
            "subject": "physics",
            "timeAllotted": 144000,
            "topic": "motion-of-connected-bodies",
            "type": "mcq",
            "year": 2026,
            "isOutOfSyllabus": false,
            "isBonus": false,
            "tags": [],
            "yearKey": "jee-main-2026-online-6th-april-evening-shift",
            "bookmark": {
              "en": {
                "title": "JEE Main 2026 (Online) 6th April Evening Shift",
                "subTitle": "Laws of Motion • Physics",
                "excerpt": "The velocity at which 6 kg mass (shown in figure) strikes the ground when it is released from a height of 6 m above the ground is $\\_\\_\\_\\_$ $\\mathrm{m} / \\mathrm{s}$. Assume pulley is massless and string is light and inextensible. (Take $\\..."
              },
              "hi": {
                "title": "JEE Main 2026 (Online) 6th April Evening Shift",
                "subTitle": "Laws of Motion • Physics",
                "excerpt": "भूतल से 6 m की ऊँचाई से छोड़े जाने पर वह वेग जिस पर 6 kg का द्रव्यमान (चित्र में दर्शाया गया) भूतल से आघात करता है, $\\_\\_\\_\\_$ $\\mathrm{m} / \\mathrm{s}$ है। मान लीजिए कि घिरनी द्रव्यमानरहित है तथा डोरी हल्की तथा अतान्य है। $\\left(\\mathrm{g}..."
              }
            },
            "questionId": "mnsik8ln",
            "from": "pq"
          },
          {
            "question_id": "mnsik8kf",
            "chapter": "electronic-devices",
            "chapterGroup": "modern-physics",
            "country": "in",
            "difficulty": "medium",
            "exam": "jee-main",
            "examGroup": "jee",
            "languages": [
              "en",
              "hi"
            ],
            "marks": 4,
            "negMarks": 1,
            "paperId": "jee-main-2026-online-6th-april-evening-shift",
            "paperTitle": "JEE Main 2026 (Online) 6th April Evening Shift",
            "permalink": "prefer-to-the-logic-circuit-given-below-for-two-inputs--jee-main-physics-units-and-measurements-kmlfq22drogugtqd",
            "question": {
              "en": {
                "comprehension": null,
                "direction": null,
                "content": "<p>Refer to the logic circuit given below. For two inputs ( $A=1, B=1$ ) and ( $A=0, B=1$ ), output ( Y ) will be $\\_\\_\\_\\_$ .</p><img alt=\"JEE Main 2026 (Online) 6th April Evening Shift Physics - Semiconductor Question 17 English\" src=\"https://app-content.cdn.examgoal.net/fly/@width/image/6y3zli1mnt2wtlq/cae23d14-5d00-45ad-bb39-875dcc1118c7/7f2a4fe0-34f4-11f1-a0ba-554d230e3732/file-6y3zli1mnt2wtlr.png?format=png\" data-orsrc=\"https://app-content.cdn.examgoal.net/image/6y3zli1mnt2wtlq/cae23d14-5d00-45ad-bb39-875dcc1118c7/7f2a4fe0-34f4-11f1-a0ba-554d230e3732/file-6y3zli1mnt2wtlr.png\" loading=\"lazy\" style=\"max-width:100%;height:auto;display:block;margin:0 auto;max-height:40vh;vertical-align:baseline\">\n",
                "options": [
                  {
                    "identifier": "A",
                    "content": "<p>1, 0 respectively</p>\n"
                  },
                  {
                    "identifier": "B",
                    "content": "<p>0, 1 respectively</p>\n"
                  },
                  {
                    "identifier": "C",
                    "content": "<p>0, 0 respectively</p>\n"
                  },
                  {
                    "identifier": "D",
                    "content": "<p>1, 1 respectively</p>"
                  }
                ],
                "explanation": "<img alt=\"JEE Main 2026 (Online) 6th April Evening Shift Physics - Semiconductor Question 17 English Explanation\" src=\"https://app-content.cdn.examgoal.net/fly/@width/image/6y3zli1mo4fa6et/2e05c888-f196-4aed-96df-2b1c13b0cadb/7f457250-3b31-11f1-8c42-c7a7a182458c/file-6y3zli1mo4fa6eu.png?format=png\" data-orsrc=\"https://app-content.cdn.examgoal.net/image/6y3zli1mo4fa6et/2e05c888-f196-4aed-96df-2b1c13b0cadb/7f457250-3b31-11f1-8c42-c7a7a182458c/file-6y3zli1mo4fa6eu.png\" loading=\"lazy\" style=\"max-width:100%;height:auto;display:block;margin:0 auto;max-height:40vh;vertical-align:baseline\">\n<p>The NOT gate gives $Y_1=\\bar{A}$, the OR gate gives $Y_2=\\bar{A}+B$, the AND gate gives $Y_3=\\bar{A}\\cdot B$, and the NOR gate gives $Y=\\overline{Y_2+Y_3}$.</p>\n<p>For $A=1,\\ B=1$: $Y_1=0$, $Y_2=0+1=1$, $Y_3=0\\cdot 1=0$, so $Y=\\overline{1+0}=\\overline{1}=0$.</p>\n<p>For $A=0,\\ B=1$: $Y_1=1$, $Y_2=1+1=1$, $Y_3=1\\cdot 1=1$, so $Y=\\overline{1+1}=\\overline{1}=0$.</p>\n<p>With $B=1$ the OR output is 1 in both cases, so the NOR output is 0 both times.</p>\n<p>Hence, the correct option is (C).</p>"
              },
              "hi": {
                "direction": null,
                "comprehension": null,
                "content": "<p>नीचे दिए गए तर्क परिपथ को सन्दर्भ लीजिए। दो निवेशों क्रमशः $(A=1, B=1)$ तथा $(A=0, B=1)$ के लिए निर्गत $Y$</p>\n<p>$\\_\\_\\_\\_$ होंगे।</p>\n<img alt=\"JEE Main 2026 (Online) 6th April Evening Shift Physics - Semiconductor Question 17 Hindi\" src=\"https://app-content.cdn.examgoal.net/fly/@width/image/6y3zli1mnt2wtlq/cae23d14-5d00-45ad-bb39-875dcc1118c7/7f2a4fe0-34f4-11f1-a0ba-554d230e3732/file-6y3zli1mnt2wtlr.png?format=png\" data-orsrc=\"https://app-content.cdn.examgoal.net/image/6y3zli1mnt2wtlq/cae23d14-5d00-45ad-bb39-875dcc1118c7/7f2a4fe0-34f4-11f1-a0ba-554d230e3732/file-6y3zli1mnt2wtlr.png\" loading=\"lazy\" style=\"max-width:100%;height:auto;display:block;margin:0 auto;max-height:40vh;vertical-align:baseline\">",
                "options": [
                  {
                    "identifier": "A",
                    "content": "<p>क्रमशः 1, 0</p>\n"
                  },
                  {
                    "identifier": "B",
                    "content": "<p>क्रमशः 0, 1</p>\n"
                  },
                  {
                    "identifier": "C",
                    "content": "<p>क्रमशः 0, 0</p>\n"
                  },
                  {
                    "identifier": "D",
                    "content": "<p>क्रमशः 1, 1</p>"
                  }
                ],
                "explanation": "<img alt=\"JEE Main 2026 (Online) 6th April Evening Shift Physics - Semiconductor Question 17 Hindi Explanation\" src=\"https://app-content.cdn.examgoal.net/fly/@width/image/6y3zli1mo4fa6et/2e05c888-f196-4aed-96df-2b1c13b0cadb/7f457250-3b31-11f1-8c42-c7a7a182458c/file-6y3zli1mo4fa6eu.png?format=png\" data-orsrc=\"https://app-content.cdn.examgoal.net/image/6y3zli1mo4fa6et/2e05c888-f196-4aed-96df-2b1c13b0cadb/7f457250-3b31-11f1-8c42-c7a7a182458c/file-6y3zli1mo4fa6eu.png\" loading=\"lazy\" style=\"max-width:100%;height:auto;display:block;margin:0 auto;max-height:40vh;vertical-align:baseline\">\n<p>NOT द्वार $Y_1=\\bar{A}$ देता है, OR द्वार $Y_2=\\bar{A}+B$ देता है, AND द्वार $Y_3=\\bar{A}\\cdot B$ देता है, और NOR द्वार $Y=\\overline{Y_2+Y_3}$ देता है।</p>\n<p>$A=1,\\ B=1$ के लिए : $Y_1=0$, $Y_2=0+1=1$, $Y_3=0\\cdot 1=0$, अतः $Y=\\overline{1+0}=\\overline{1}=0$।</p>\n<p>$A=0,\\ B=1$ के लिए : $Y_1=1$, $Y_2=1+1=1$, $Y_3=1\\cdot 1=1$, अतः $Y=\\overline{1+1}=\\overline{1}=0$।</p>\n<p>$B=1$ होने पर दोनों स्थितियों में OR निर्गत 1 है, अतः दोनों बार NOR निर्गत 0 है।</p>\n<p>अतः, सही विकल्प (C) है।</p>"
              }
            },
            "section": [
              "chapter",
              "paper"
            ],
            "subject": "physics",
            "timeAllotted": 144000,
            "topic": "digital-circuits",
            "type": "mcq",
            "year": 2026,
            "isOutOfSyllabus": false,
            "isBonus": false,
            "tags": [],
            "yearKey": "jee-main-2026-online-6th-april-evening-shift",
            "bookmark": {
              "en": {
                "title": "JEE Main 2026 (Online) 6th April Evening Shift",
                "subTitle": "Electronic Devices • Physics",
                "excerpt": "Refer to the logic circuit given below. For two inputs ( $A=1, B=1$ ) and ( $A=0, B=1$ ), output ( Y ) will be $\\_\\_\\_\\_$ .\n"
              },
              "hi": {
                "title": "JEE Main 2026 (Online) 6th April Evening Shift",
                "subTitle": "Electronic Devices • Physics",
                "excerpt": "नीचे दिए गए तर्क परिपथ को सन्दर्भ लीजिए। दो निवेशों क्रमशः $(A=1, B=1)$ तथा $(A=0, B=1)$ के लिए निर्गत $Y$\n$\\_\\_\\_\\_$ होंगे।\n"
              }
            },
            "questionId": "mnsik8kf",
            "from": "pq"
          },
          {
            "question_id": "mnsik8je",
            "chapter": "geometrical-optics",
            "chapterGroup": "optics",
            "country": "in",
            "difficulty": "easy",
            "exam": "jee-main",
            "examGroup": "jee",
            "languages": [
              "en",
              "hi"
            ],
            "marks": 4,
            "negMarks": 1,
            "paperId": "jee-main-2026-online-6th-april-evening-shift",
            "paperTitle": "JEE Main 2026 (Online) 6th April Evening Shift",
            "permalink": "pangle-of-minimum-deviation-is-equal-to-the-half-of-the-an-jee-main-physics-units-and-measurements-huketgite5pr54st",
            "question": {
              "en": {
                "comprehension": null,
                "direction": null,
                "content": "<p>Angle of minimum deviation is equal to the half of the angle of prism in an equilateral prism. The refractive index of the prism is $\\_\\_\\_\\_$</p>\n",
                "options": [
                  {
                    "identifier": "A",
                    "content": "<p>1.5</p>\n"
                  },
                  {
                    "identifier": "B",
                    "content": "<p>$\\sqrt{3}$</p>\n"
                  },
                  {
                    "identifier": "C",
                    "content": "<p>$\\sqrt{2}$</p>\n"
                  },
                  {
                    "identifier": "D",
                    "content": "<p>1.65</p>"
                  }
                ],
                "explanation": "<p>For a prism with angle A and refractive index $\\mu$, the relationship between the angle of minimum deviation ( $\\delta_{\\mathrm{m}}$ ) and refractive index is given by:</p>\n<p>$$ \\mu=\\frac{\\sin \\left(\\frac{A+\\delta_m}{2}\\right)}{\\sin \\left(\\frac{A}{2}\\right)} $$</p>\n<p>For equilateral prism the angle of the prism is $\\mathrm{A}=60^{\\circ}$.</p>\n<p>The angle of minimum deviation is half the angle of prism $\\left(\\delta_m=\\frac{A}{2}\\right)$.</p>\n<p>Therefore, $\\delta_m=\\frac{60^{\\circ}}{2}=30^{\\circ}$</p>\n<p>Substituting $\\mathrm{A}=60^{\\circ}$ and $\\delta_{\\mathrm{m}}=30^{\\circ}$ into the formula:</p>\n<p>$$ \\mu=\\frac{\\sin \\left(\\frac{60^{\\circ}+30^{\\circ}}{2}\\right)}{\\sin \\left(\\frac{60^{\\circ}}{2}\\right)} $$</p>\n<p>$$\\Rightarrow $$ $\\mu=\\frac{\\sin \\left(45^{\\circ}\\right)}{\\sin \\left(30^{\\circ}\\right)}$</p>\n<p>$$\\Rightarrow $$ $\\mu=\\frac{1 / \\sqrt{2}}{1 / 2}=\\frac{2}{\\sqrt{2}}$</p>\n<p>$$\\Rightarrow $$ $$ \\mu=\\sqrt{2} $$</p>\n<p>Therefore, the refractive index of the prism is $\\sqrt{2}$. </p>\n<p>Thus the correct option is (C).</p>"
              },
              "hi": {
                "direction": null,
                "comprehension": null,
                "content": "<p>एक समबाहु प्रिज़्म में, न्यूनतम विचलन कोण, प्रिज़्म कोण का आधा है। प्रिज़्म का अपवर्तनांक $\\_\\_\\_\\_$ है।</p>\n\n\n\n",
                "options": [
                  {
                    "identifier": "A",
                    "content": "<p>1.5</p>"
                  },
                  {
                    "identifier": "B",
                    "content": "<p>$\\sqrt{3}$</p>"
                  },
                  {
                    "identifier": "C",
                    "content": "<p>$\\sqrt{2}$</p>"
                  },
                  {
                    "identifier": "D",
                    "content": "<p>1.65</p>"
                  }
                ],
                "explanation": "<p>कोण A और अपवर्तनांक $\\mu$ वाले प्रिज्म के लिए, न्यूनतम विचलन कोण ( $\\delta_{\\mathrm{m}}$ ) और अपवर्तनांक के बीच का संबंध इस प्रकार दिया जाता है:</p><p>$$ \\mu=\\frac{\\sin \\left(\\frac{A+\\delta_m}{2}\\right)}{\\sin \\left(\\frac{A}{2}\\right)} $$</p><p>समबाहु प्रिज्म के लिए प्रिज्म का कोण $\\mathrm{A}=60^{\\circ}$ है।</p><p>न्यूनतम विचलन कोण प्रिज्म के कोण का आधा है $\\left(\\delta_m=\\frac{A}{2}\\right)$।</p><p>इसलिए, $\\delta_m=\\frac{60^{\\circ}}{2}=30^{\\circ}$</p><p>सूत्र में $\\mathrm{A}=60^{\\circ}$ और $\\delta_{\\mathrm{m}}=30^{\\circ}$ प्रतिस्थापित करने पर:</p><p>$$ \\mu=\\frac{\\sin \\left(\\frac{60^{\\circ}+30^{\\circ}}{2}\\right)}{\\sin \\left(\\frac{60^{\\circ}}{2}\\right)} $$</p><p>$$\\Rightarrow $$ $\\mu=\\frac{\\sin \\left(45^{\\circ}\\right)}{\\sin \\left(30^{\\circ}\\right)}$</p><p>$$\\Rightarrow $$ $\\mu=\\frac{1 / \\sqrt{2}}{1 / 2}=\\frac{2}{\\sqrt{2}}$</p><p>$$\\Rightarrow $$ $$ \\mu=\\sqrt{2} $$</p><p>इसलिए, प्रिज्म का अपवर्तनांक $\\sqrt{2}$ है। </p><p>अतः सही विकल्प (C) है।</p>"
              }
            },
            "section": [
              "chapter",
              "paper"
            ],
            "subject": "physics",
            "timeAllotted": 144000,
            "topic": "refraction-tir-and-prism",
            "type": "mcq",
            "year": 2026,
            "isOutOfSyllabus": false,
            "isBonus": false,
            "tags": [],
            "yearKey": "jee-main-2026-online-6th-april-evening-shift",
            "bookmark": {
              "en": {
                "title": "JEE Main 2026 (Online) 6th April Evening Shift",
                "subTitle": "Geometrical Optics • Physics",
                "excerpt": "Angle of minimum deviation is equal to the half of the angle of prism in an equilateral prism. The refractive index of the prism is $\\_\\_\\_\\_$\n"
              },
              "hi": {
                "title": "JEE Main 2026 (Online) 6th April Evening Shift",
                "subTitle": "Geometrical Optics • Physics",
                "excerpt": "एक समबाहु प्रिज़्म में, न्यूनतम विचलन कोण, प्रिज़्म कोण का आधा है। प्रिज़्म का अपवर्तनांक $\\_\\_\\_\\_$ है।\n\n\n\n"
              }
            },
            "questionId": "mnsik8je",
            "from": "pq"
          },
          {
            "question_id": "mnsik8i4",
            "chapter": "atoms-and-nuclei",
            "chapterGroup": "modern-physics",
            "country": "in",
            "difficulty": "easy",
            "exam": "jee-main",
            "examGroup": "jee",
            "languages": [
              "en",
              "hi"
            ],
            "marks": 4,
            "negMarks": 1,
            "paperId": "jee-main-2026-online-6th-april-evening-shift",
            "paperTitle": "JEE Main 2026 (Online) 6th April Evening Shift",
            "permalink": "pthe-energy-released-if-hydrogen-atoms-are-combined-to-for-jee-main-physics-units-and-measurements-1a0udqyahxekpvpf",
            "question": {
              "en": {
                "comprehension": null,
                "direction": null,
                "content": "<p>The energy released if hydrogen atoms are combined to form ${ }_2^4 \\mathrm{He}$ is $\\_\\_\\_\\_$ MeV .</p>\n<p>(Take binding energies per nucleon of ${ }_1^2 \\mathrm{H}$ and ${ }_2^4 \\mathrm{He}$ as 1.1 MeV and 7.2 MeV , respectively)</p>\n",
                "options": [
                  {
                    "identifier": "A",
                    "content": "<p>6.1</p>\n"
                  },
                  {
                    "identifier": "B",
                    "content": "<p>24.4</p>\n"
                  },
                  {
                    "identifier": "C",
                    "content": "<p>26.6</p>\n"
                  },
                  {
                    "identifier": "D",
                    "content": "<p>5</p>"
                  }
                ],
                "explanation": "<p>The binding energy (B.E.) of a nucleus is the energy required to disassemble it into its constituent nucleons.</p>\n<p>Total B.E. $=($ Binding Energy per nucleon $) \\times($ Number of nucleons A$)$</p>\n<p>Energy Released (Q) = (Total B.E. of Products) - (Total B.E. of Reactants)</p>\n<p>The given reaction is $\\mathrm{H}_1^2+\\mathrm{H}_1^2 \\rightarrow \\mathrm{He}_2^4$</p>\n<p>The reactants are two nuclei of $\\mathrm{H}_1^2$.</p>\n<p>B.E. per nucleon of $\\mathrm{H}_1^2=1.1 \\mathrm{MeV}$</p>\n<p>Number of nucleons (A) for one $\\mathrm{H}_1^2=2$</p>\n<p>So, total B.E. of reactants $=2 \\times(1.1 \\times 2)=4.4 \\mathrm{MeV}$</p>\n<p>The product is one nucleus of $\\mathrm{He}_2^4$.</p>\n<p>B.E. per nucleon of $\\mathrm{He}_2^4=7.2 \\mathrm{MeV}$</p>\n<p>Number of nucleons (A) for $\\mathrm{He}_2^4=4$</p>\n<p>So, total B.E. of product $=7.2 \\times 4=28.8 \\mathrm{MeV}$</p>\n<p>Hence, energy released during reaction is,</p>\n<p>$$ \\mathrm{Q}=28.8 \\mathrm{MeV}-4.4 \\mathrm{MeV} $$</p>\n<p>$$\\Rightarrow $$ $$ \\mathrm{Q}=24.4 \\mathrm{MeV} $$</p>\n<p>Therefore, the energy released if hydrogen atoms are combined to form $\\mathrm{He}_2^4$ is 24.4 MeV . </p>\n<p>Thus, the correct option is (B).</p>"
              },
              "hi": {
                "direction": null,
                "comprehension": null,
                "content": "<p>${ }_2^4 \\mathrm{He}$ के निर्माण के लिए हाइड्रोजन परमाणुओं के संयोजन से मुक्त ऊर्जा $\\_\\_\\_\\_$ MeV है।</p>\n<p>( ${ }_1^2 \\mathrm{H}$ तथा ${ }_2^4 \\mathrm{He}$ की प्रति न्यूक्लियान बंधन ऊर्जाएँ क्रमशः 1.1 MeV तथा 7.2 MeV लीजिए)</p>",
                "options": [
                  {
                    "identifier": "A",
                    "content": "<p>6.1</p>\n"
                  },
                  {
                    "identifier": "B",
                    "content": "<p>24.4</p>\n"
                  },
                  {
                    "identifier": "C",
                    "content": "<p>26.6</p>\n"
                  },
                  {
                    "identifier": "D",
                    "content": "<p>5</p>"
                  }
                ],
                "explanation": "<p>किसी नाभिक की बंधन ऊर्जा (B.E.) वह ऊर्जा होती है जो इसे इसके घटक न्यूक्लियॉनों में अलग करने के लिए आवश्यक होती है।</p>\n<p>कुल B.E. $=($ प्रति न्यूक्लियॉन बंधन ऊर्जा $) \\times($ न्यूक्लियॉनों की संख्या A$)$</p>\n<p>मुक्त ऊर्जा (Q) = (उत्पादों की कुल B.E.) - (अभिकारकों की कुल B.E.)</p>\n<p>दी गई अभिक्रिया है $\\mathrm{H}_1^2+\\mathrm{H}_1^2 \\rightarrow \\mathrm{He}_2^4$</p>\n<p>अभिकारक $\\mathrm{H}_1^2$ के दो नाभिक हैं।</p>\n<p>$\\mathrm{H}_1^2$ की प्रति न्यूक्लियॉन B.E. $=1.1 \\mathrm{MeV}$</p>\n<p>एक $\\mathrm{H}_1^2$ के लिए न्यूक्लियॉनों की संख्या (A) $=2$</p>\n<p>इसलिए, अभिकारकों की कुल B.E. $=2 \\times(1.1 \\times 2)=4.4 \\mathrm{MeV}$</p>\n<p>उत्पाद $\\mathrm{He}_2^4$ का एक नाभिक है।</p>\n<p>$\\mathrm{He}_2^4$ की प्रति न्यूक्लियॉन B.E. $=7.2 \\mathrm{MeV}$</p>\n<p>$\\mathrm{He}_2^4$ के लिए न्यूक्लियॉनों की संख्या (A) $=4$</p>\n<p>इसलिए, उत्पाद की कुल B.E. $=7.2 \\times 4=28.8 \\mathrm{MeV}$</p>\n<p>अतः अभिक्रिया के दौरान मुक्त ऊर्जा है,</p>\n<p>$$ \\mathrm{Q}=28.8 \\mathrm{MeV}-4.4 \\mathrm{MeV} $$</p>\n<p>$$\\Rightarrow $$ $$ \\mathrm{Q}=24.4 \\mathrm{MeV} $$</p>\n<p>इसलिए, यदि हाइड्रोजन परमाणुओं को मिलाकर $\\mathrm{He}_2^4$ बनाया जाता है, तो मुक्त ऊर्जा 24.4 MeV होगी। </p>\n<p>अतः सही विकल्प (B) है।</p>"
              }
            },
            "section": [
              "chapter",
              "paper"
            ],
            "subject": "physics",
            "timeAllotted": 144000,
            "topic": "nuclear-fission-and-fusion-and-binding-energy",
            "type": "mcq",
            "year": 2026,
            "isOutOfSyllabus": false,
            "isBonus": false,
            "tags": [],
            "yearKey": "jee-main-2026-online-6th-april-evening-shift",
            "bookmark": {
              "en": {
                "title": "JEE Main 2026 (Online) 6th April Evening Shift",
                "subTitle": "Atoms and Nuclei • Physics",
                "excerpt": "The energy released if hydrogen atoms are combined to form ${ }_2^4 \\mathrm{He}$ is $\\_\\_\\_\\_$ MeV .\n(Take binding energies per nucleon of ${ }_1^2 \\mathrm{H}$ and ${ }_2^4 \\mathrm{He}$ as 1.1 MeV and 7.2 MeV , respectively)\n"
              },
              "hi": {
                "title": "JEE Main 2026 (Online) 6th April Evening Shift",
                "subTitle": "Atoms and Nuclei • Physics",
                "excerpt": "${ }_2^4 \\mathrm{He}$ के निर्माण के लिए हाइड्रोजन परमाणुओं के संयोजन से मुक्त ऊर्जा $\\_\\_\\_\\_$ MeV है।\n( ${ }_1^2 \\mathrm{H}$ तथा ${ }_2^4 \\mathrm{He}$ की प्रति न्यूक्लियान बंधन ऊर्जाएँ क्रमशः 1.1 MeV तथा 7.2 MeV लीजिए)"
              }
            },
            "questionId": "mnsik8i4",
            "from": "pq"
          },
          {
            "question_id": "mnsik8hc",
            "chapter": "capacitor",
            "chapterGroup": "electricity",
            "country": "in",
            "difficulty": "easy",
            "exam": "jee-main",
            "examGroup": "jee",
            "languages": [
              "en",
              "hi"
            ],
            "marks": 4,
            "negMarks": 1,
            "paperId": "jee-main-2026-online-6th-april-evening-shift",
            "paperTitle": "JEE Main 2026 (Online) 6th April Evening Shift",
            "permalink": "pa-sphere-of-capacitance-100-pf-is-charged-to-a-potential-jee-main-physics-units-and-measurements-r4x8glpfcimccexx",
            "question": {
              "en": {
                "comprehension": null,
                "direction": null,
                "content": "<p>A sphere of capacitance 100 pF is charged to a potential of 100 V . Another identical uncharged metal sphere is brought in contact with the charged sphere, then the change in the total energy stored on these spheres, when they touch is $\\alpha \\times 10^{-7} \\mathrm{~J}$. The value of $\\alpha$ is $\\_\\_\\_\\_$ .</p>\n<p>(combined capacitance of spheres is 200 pF )</p>\n",
                "options": [
                  {
                    "identifier": "A",
                    "content": "<p>5</p>\n"
                  },
                  {
                    "identifier": "B",
                    "content": "<p>$\\frac{5}{2}$</p>\n"
                  },
                  {
                    "identifier": "C",
                    "content": "<p>$\\frac{7}{2}$</p>\n"
                  },
                  {
                    "identifier": "D",
                    "content": "<p>$\\frac{9}{2}$</p>"
                  }
                ],
                "explanation": "<p>The work done in charging a capacitor is stored as electrostatic potential energy. If a charge dq is moved to a capacitor of capacitance C at potential $\\mathrm{V}=\\mathrm{q} / \\mathrm{C}$, the work dW is:</p>\n<p>$$ \\mathrm{dW}=\\mathrm{Vdq}=\\frac{\\mathrm{q}}{\\mathrm{C}} \\mathrm{dq} $$</p>\n<p>Integrating from $\\mathrm{q}=0$ to total charge $\\mathrm{q}=\\mathrm{Q}$ :</p>\n<p>$$ \\mathrm{U}=\\int_0^{\\mathrm{Q}} \\frac{\\mathrm{q}}{\\mathrm{C}} \\mathrm{dq}=\\frac{1}{\\mathrm{c}} \\int_0^{\\mathrm{Q}} \\mathrm{qdq}=\\frac{\\mathrm{Q}^2}{2 \\mathrm{C}} $$</p>\n<p>Using $\\mathrm{Q}=\\mathrm{CV}$,</p>\n<p>$$ \\mathrm{U}=\\frac{1}{2} \\mathrm{CV}^2 $$</p>\n<p>Initially, only the first sphere ( $\\mathrm{C}_1=100 \\mathrm{pF}$ ) is charged to $\\mathrm{V}_1=100 \\mathrm{~V}$.</p>\n<p>$$ U_i=\\frac{1}{2} C_1 V_1^2 $$</p>\n<p>$$\\Rightarrow $$ $U_i=\\frac{1}{2} \\times\\left(100 \\times 10^{-12}\\right) \\times(100)^2$</p>\n<p>$$\\Rightarrow $$ $$ \\mathrm{U}_{\\mathrm{i}}=\\frac{1}{2} \\times 10^{-10} \\times 10^4=0.5 \\times 10^{-6} \\mathrm{~J}=5 \\times 10^{-7} \\mathrm{~J} $$</p>\n<p>Finally, when the spheres touch, they share charge until they reach a common potential $\\mathrm{V}_{\\mathrm{c}}$.</p>\n<p>Since the spheres are identical ( $\\mathrm{C}_1=\\mathrm{C}_2=100 \\mathrm{pF}$ ), the charge Q is shared equally, and</p>\n<p>$$ \\mathrm{V}_{\\mathrm{c}}=\\frac{\\text { Total Charge }}{\\text { Total Capacitance }}=\\frac{\\mathrm{C}_1 \\mathrm{~V}_1+0}{\\mathrm{C}_1+\\mathrm{C}_2}=\\frac{\\mathrm{V}_1}{2}=50 \\mathrm{~V} . $$</p>\n<p>So, the final energy is,</p>\n<p>$$ U_f=\\frac{1}{2}\\left(C_1+C_2\\right) V_c^2 $$</p>\n<p>$$\\Rightarrow $$ $U_f=\\frac{1}{2} \\times\\left(200 \\times 10^{-12}\\right) \\times(50)^2$</p>\n<p>$$\\Rightarrow $$ $$ U_f=100 \\times 10^{-12} \\times 2500=2.5 \\times 10^{-7} J $$</p>\n<p>So, the change in energy is,</p>\n<p>$$ \\Delta U=U_i-U_f $$</p>\n<p>$$\\Rightarrow $$ $\\Delta \\mathrm{U}=5 \\times 10^{-7} \\mathrm{~J}-2.5 \\times 10^{-7} \\mathrm{~J}=2.5 \\times 10^{-7} \\mathrm{~J}=\\alpha \\times 10^{-7} \\mathrm{~J}$</p>\n<p>$\\Rightarrow \\alpha=2.5=\\frac{5}{2}$</p>"
              },
              "hi": {
                "direction": null,
                "comprehension": null,
                "content": "<p>धारिता 100 pF का एक गोला 100 V के विभव तक आवेशित है। एक अन्य अनावेशित धात्विक गोला इस आवेशित गोले के सम्पर्क में लाया जाता है, तो स्पर्श करने पर गोलों पर संग्रहित कुल ऊर्जा में परिवर्तन $\\alpha \\times 10^{-7} \\mathrm{~J}$ है। $\\alpha$ का मान $\\_\\_\\_\\_$ है।</p>\n<p>(गोलों की संयुक्त धारिता 200 pF है)</p>\n",
                "options": [
                  {
                    "identifier": "A",
                    "content": "<p>5</p>"
                  },
                  {
                    "identifier": "B",
                    "content": "<p>$\\frac{5}{2}$</p>\n"
                  },
                  {
                    "identifier": "C",
                    "content": "<p>$\\frac{7}{2}$</p>"
                  },
                  {
                    "identifier": "D",
                    "content": "<p>$\\frac{9}{2}$</p>"
                  }
                ],
                "explanation": "<p>संधारित्र को आवेशित करने में किया गया कार्य स्थिरविद्युत स्थितिज ऊर्जा के रूप में संचित होता है। यदि आवेश dq को धारिता C वाले संधारित्र, जिसका विभव $\\mathrm{V}=\\mathrm{q} / \\mathrm{C}$ है, तक ले जाया जाता है, तो किया गया कार्य dW है:</p>\n<p>$$ \\mathrm{dW}=\\mathrm{Vdq}=\\frac{\\mathrm{q}}{\\mathrm{C}} \\mathrm{dq} $$</p>\n<p>$\\mathrm{q}=0$ से कुल आवेश $\\mathrm{q}=\\mathrm{Q}$ तक समाकलन करने पर:</p>\n<p>$$ \\mathrm{U}=\\int_0^{\\mathrm{Q}} \\frac{\\mathrm{q}}{\\mathrm{C}} \\mathrm{dq}=\\frac{1}{\\mathrm{c}} \\int_0^{\\mathrm{Q}} \\mathrm{qdq}=\\frac{\\mathrm{Q}^2}{2 \\mathrm{C}} $$</p>\n<p>$\\mathrm{Q}=\\mathrm{CV}$ का उपयोग करने पर,</p>\n<p>$$ \\mathrm{U}=\\frac{1}{2} \\mathrm{CV}^2 $$</p>\n<p>प्रारंभ में, केवल पहला गोला ( $\\mathrm{C}_1=100 \\mathrm{pF}$ ) $\\mathrm{V}_1=100 \\mathrm{~V}$ तक आवेशित किया जाता है।</p>\n<p>$$ U_i=\\frac{1}{2} C_1 V_1^2 $$</p>\n<p>$$\\Rightarrow $$ $U_i=\\frac{1}{2} \\times\\left(100 \\times 10^{-12}\\right) \\times(100)^2$</p>\n<p>$$\\Rightarrow $$ $$ \\mathrm{U}_{\\mathrm{i}}=\\frac{1}{2} \\times 10^{-10} \\times 10^4=0.5 \\times 10^{-6} \\mathrm{~J}=5 \\times 10^{-7} \\mathrm{~J} $$</p>\n<p>अंततः, जब गोले स्पर्श करते हैं, तो वे तब तक आवेश साझा करते हैं जब तक कि वे एक उभयनिष्ठ विभव $\\mathrm{V}_{\\mathrm{c}}$ तक नहीं पहुँच जाते।</p>\n<p>चूँकि गोले समान हैं ( $\\mathrm{C}_1=\\mathrm{C}_2=100 \\mathrm{pF}$ ), इसलिए आवेश Q समान रूप से साझा होता है, और</p>\n<p>$$ \\mathrm{V}_{\\mathrm{c}}=\\frac{\\text { Total Charge }}{\\text { Total Capacitance }}=\\frac{\\mathrm{C}_1 \\mathrm{~V}_1+0}{\\mathrm{C}_1+\\mathrm{C}_2}=\\frac{\\mathrm{V}_1}{2}=50 \\mathrm{~V} . $$</p>\n<p>इसलिए, अंतिम ऊर्जा है,</p>\n<p>$$ U_f=\\frac{1}{2}\\left(C_1+C_2\\right) V_c^2 $$</p>\n<p>$$\\Rightarrow $$ $U_f=\\frac{1}{2} \\times\\left(200 \\times 10^{-12}\\right) \\times(50)^2$</p>\n<p>$$\\Rightarrow $$ $$ U_f=100 \\times 10^{-12} \\times 2500=2.5 \\times 10^{-7} J $$</p>\n<p>इसलिए, ऊर्जा में परिवर्तन है,</p>\n<p>$$ \\Delta U=U_i-U_f $$</p>\n<p>$$\\Rightarrow $$ $\\Delta \\mathrm{U}=5 \\times 10^{-7} \\mathrm{~J}-2.5 \\times 10^{-7} \\mathrm{~J}=2.5 \\times 10^{-7} \\mathrm{~J}=\\alpha \\times 10^{-7} \\mathrm{~J}$</p>\n<p>$\\Rightarrow \\alpha=2.5=\\frac{5}{2}$</p>"
              }
            },
            "section": [
              "chapter",
              "paper"
            ],
            "subject": "physics",
            "timeAllotted": 144000,
            "topic": "electric-energy-stored-by-capacitor",
            "type": "mcq",
            "year": 2026,
            "isOutOfSyllabus": false,
            "isBonus": false,
            "tags": [],
            "yearKey": "jee-main-2026-online-6th-april-evening-shift",
            "bookmark": {
              "en": {
                "title": "JEE Main 2026 (Online) 6th April Evening Shift",
                "subTitle": "Capacitor • Physics",
                "excerpt": "A sphere of capacitance 100 pF is charged to a potential of 100 V . Another identical uncharged metal sphere is brought in contact with the charged sphere, then the change in the total energy stored on these spheres, when they touch is $\\al..."
              },
              "hi": {
                "title": "JEE Main 2026 (Online) 6th April Evening Shift",
                "subTitle": "Capacitor • Physics",
                "excerpt": "धारिता 100 pF का एक गोला 100 V के विभव तक आवेशित है। एक अन्य अनावेशित धात्विक गोला इस आवेशित गोले के सम्पर्क में लाया जाता है, तो स्पर्श करने पर गोलों पर संग्रहित कुल ऊर्जा में परिवर्तन $\\alpha \\times 10^{-7} \\mathrm{~J}$ है। $\\alpha$ का मा..."
              }
            },
            "questionId": "mnsik8hc",
            "from": "pq"
          },
          {
            "question_id": "mnsik8ge",
            "chapter": "electromagnetic-induction",
            "chapterGroup": "electricity",
            "country": "in",
            "difficulty": "easy",
            "exam": "jee-main",
            "examGroup": "jee",
            "languages": [
              "en",
              "hi"
            ],
            "marks": 4,
            "negMarks": 1,
            "paperId": "jee-main-2026-online-6th-april-evening-shift",
            "paperTitle": "JEE Main 2026 (Online) 6th April Evening Shift",
            "permalink": "pa-square-loop-of-side-2-cm-is-placed-in-a-time-varying-ma-jee-main-physics-units-and-measurements-z0gxa0kuzl5tjbxd",
            "question": {
              "en": {
                "comprehension": null,
                "direction": null,
                "content": "<p>A square loop of side 2 cm is placed in a time varying magnetic field with magnitude as $B=0.4 \\sin (300 t)$ Tesla. The normal to the plane of loop makes an angle of $60^{\\circ}$ with the field. The maximum induced emf produced in the loop is $\\_\\_\\_\\_$ mV .</p>",
                "options": [
                  {
                    "identifier": "A",
                    "content": "<p>12</p>"
                  },
                  {
                    "identifier": "B",
                    "content": "<p>18</p>"
                  },
                  {
                    "identifier": "C",
                    "content": "<p>21</p>"
                  },
                  {
                    "identifier": "D",
                    "content": "<p>24</p>"
                  }
                ],
                "explanation": "<p><img alt=\"JEE Main 2026 (Online) 6th April Evening Shift Physics - Electromagnetic Induction Question 8 English Explanation\" src=\"https://app-content.cdn.examgoal.net/fly/@width/image/6y3zli1mo4eug49/90006487-a0f1-47e3-9146-e277516c714b/c9d2c090-3b2f-11f1-8c42-c7a7a182458c/file-6y3zli1mo4eug4a.png?format=png\" data-orsrc=\"https://app-content.cdn.examgoal.net/image/6y3zli1mo4eug49/90006487-a0f1-47e3-9146-e277516c714b/c9d2c090-3b2f-11f1-8c42-c7a7a182458c/file-6y3zli1mo4eug4a.png\" loading=\"lazy\" style=\"max-width:100%;height:auto;display:block;margin:0 auto;max-height:40vh;vertical-align:baseline\"></p>\n<p>Magnetic flux $\\phi$ through a loop is $\\phi=\\overrightarrow{\\mathrm{B}} \\cdot \\overrightarrow{\\mathrm{A}}=\\mathrm{BA} \\cos \\theta$.</p>\n<p>According to Faraday's Law, the induced emf $\\varepsilon$ is the negative rate of change of flux:</p>\n<p>$$ \\varepsilon=-\\frac{\\mathrm{d} \\phi}{\\mathrm{dt}}=-\\frac{\\mathrm{d}}{\\mathrm{dt}}(\\mathrm{BA} \\cos \\theta) $$</p>\n<p>Since area (A) and angle ( $\\theta$ ) are constant.</p>\n<p>$$ \\varepsilon=-\\mathrm{A} \\cos \\theta \\frac{\\mathrm{~dB}}{\\mathrm{dt}} $$</p>\n<p>The length of side of square is $\\mathrm{s}=2 \\mathrm{~cm}=0.02 \\mathrm{~m}$.</p>\n<p>Then the area of loop is,</p>\n<p>$$ A=s^2=(0.02)^2=4 \\times 10^{-4} \\mathrm{~m}^2 $$</p>\n<p>The angle made by magnetic field with the normal to the plane of loop is $\\theta=60^{\\circ}$</p>\n<p>The time varying magnetic field is $B=0.4 \\sin (300 t)$.</p>\n<p>The rate of change of magnetic field is</p>\n<p>$$ \\frac{\\mathrm{dB}}{\\mathrm{dt}}=\\frac{\\mathrm{d}}{\\mathrm{dt}}(0.4 \\sin (300 \\mathrm{t}))=0.4 \\times 300 \\cos (300 \\mathrm{t})=120 \\cos (300 \\mathrm{t}) $$</p>\n<p>Substituting into the emf equation :</p>\n<p>$$ \\varepsilon=-\\left(4 \\times 10^{-4}\\right) \\cos \\left(60^{\\circ}\\right)[120 \\cos (300 \\mathrm{t})] $$</p>\n<p>$$\\Rightarrow $$ $$ \\varepsilon=-\\left(4 \\times 10^{-4}\\right) \\times 0.5 \\times 120 \\cos (300 t)=-0.024 \\cos (300 t) V $$</p>\n<p>The maximum induced emf $\\left(\\varepsilon_{\\text {max }}\\right)$ occurs when $\\cos (300 t)=1$ :</p>\n<p>$$ \\varepsilon_{\\max }=0.024 \\mathrm{~V}=24 \\mathrm{mV} $$</p>\n<p>Therefore, the magnitude of maximum induced emf is 24 mV . </p>\n<p>Thus, the correct option is (D).</p>"
              },
              "hi": {
                "direction": null,
                "comprehension": null,
                "content": "<p>भुजा 2 cm वाला एक वर्गाकार पाश $B=0.4 \\sin (300 t)$ Tesla परिमाण के एक समय परिवर्ती चुम्बकीय क्षेत्र में रखा है। पाश के तल पर अभिलम्ब, क्षेत्र के साथ $60^{\\circ}$ का कोण बनाता है। पाश में उत्पन्न अधिकतम प्रेरित emf $\\_\\_\\_\\_$ mV है।</p>",
                "options": [
                  {
                    "identifier": "A",
                    "content": "<p>12</p>\n"
                  },
                  {
                    "identifier": "B",
                    "content": "<p>18</p>\n"
                  },
                  {
                    "identifier": "C",
                    "content": "<p>21</p>\n"
                  },
                  {
                    "identifier": "D",
                    "content": "<p>24</p>"
                  }
                ],
                "explanation": "<p><img alt=\"JEE Main 2026 (Online) 6th April Evening Shift Physics - Electromagnetic Induction Question 8 Hindi Explanation\" src=\"https://app-content.cdn.examgoal.net/fly/@width/image/6y3zli1mo4eug49/90006487-a0f1-47e3-9146-e277516c714b/c9d2c090-3b2f-11f1-8c42-c7a7a182458c/file-6y3zli1mo4eug4a.png?format=png\" data-orsrc=\"https://app-content.cdn.examgoal.net/image/6y3zli1mo4eug49/90006487-a0f1-47e3-9146-e277516c714b/c9d2c090-3b2f-11f1-8c42-c7a7a182458c/file-6y3zli1mo4eug4a.png\" loading=\"lazy\" style=\"max-width:100%;height:auto;display:block;margin:0 auto;max-height:40vh;vertical-align:baseline\"></p>\n<p>एक लूप से गुजरने वाला चुंबकीय फ्लक्स $\\phi$, $\\phi=\\overrightarrow{\\mathrm{B}} \\cdot \\overrightarrow{\\mathrm{A}}=\\mathrm{BA} \\cos \\theta$ होता है।</p>\n<p>फैराडे के नियम के अनुसार, प्रेरित emf $\\varepsilon$ फ्लक्स में होने वाले परिवर्तन की दर का ऋणात्मक होता है:</p>\n<p>$$ \\varepsilon=-\\frac{\\mathrm{d} \\phi}{\\mathrm{dt}}=-\\frac{\\mathrm{d}}{\\mathrm{dt}}(\\mathrm{BA} \\cos \\theta) $$</p>\n<p>चूँकि क्षेत्रफल (A) और कोण ( $\\theta$ ) नियत हैं।</p>\n<p>$$ \\varepsilon=-\\mathrm{A} \\cos \\theta \\frac{\\mathrm{~dB}}{\\mathrm{dt}} $$</p>\n<p>वर्ग की भुजा की लंबाई $\\mathrm{s}=2 \\mathrm{~cm}=0.02 \\mathrm{~m}$ है।</p>\n<p>तब लूप का क्षेत्रफल है,</p>\n<p>$$ A=s^2=(0.02)^2=4 \\times 10^{-4} \\mathrm{~m}^2 $$</p>\n<p>लूप के तल के अभिलंब के साथ चुंबकीय क्षेत्र द्वारा बनाया गया कोण $\\theta=60^{\\circ}$ है।</p>\n<p>समय-परिवर्ती चुंबकीय क्षेत्र $B=0.4 \\sin (300 t)$ है।</p>\n<p>चुंबकीय क्षेत्र में परिवर्तन की दर है</p>\n<p>$$ \\frac{\\mathrm{dB}}{\\mathrm{dt}}=\\frac{\\mathrm{d}}{\\mathrm{dt}}(0.4 \\sin (300 \\mathrm{t}))=0.4 \\times 300 \\cos (300 \\mathrm{t})=120 \\cos (300 \\mathrm{t}) $$</p>\n<p>इसे emf के समीकरण में प्रतिस्थापित करने पर :</p>\n<p>$$ \\varepsilon=-\\left(4 \\times 10^{-4}\\right) \\cos \\left(60^{\\circ}\\right)[120 \\cos (300 \\mathrm{t})] $$</p>\n<p>$$\\Rightarrow $$ $$ \\varepsilon=-\\left(4 \\times 10^{-4}\\right) \\times 0.5 \\times 120 \\cos (300 t)=-0.024 \\cos (300 t) V $$</p>\n<p>अधिकतम प्रेरित emf $\\left(\\varepsilon_{\\text {max }}\\right)$ तब प्राप्त होता है जब $\\cos (300 t)=1$ :</p>\n<p>$$ \\varepsilon_{\\max }=0.024 \\mathrm{~V}=24 \\mathrm{mV} $$</p>\n<p>इसलिए, अधिकतम प्रेरित emf का परिमाण 24 mV है। </p>\n<p>अतः, सही विकल्प (D) है।</p>"
              }
            },
            "section": [
              "chapter",
              "paper"
            ],
            "subject": "physics",
            "timeAllotted": 144000,
            "topic": "magnetic-flux-faradays-and-lenzs-laws",
            "type": "mcq",
            "year": 2026,
            "isOutOfSyllabus": false,
            "isBonus": false,
            "tags": [],
            "yearKey": "jee-main-2026-online-6th-april-evening-shift",
            "bookmark": {
              "en": {
                "title": "JEE Main 2026 (Online) 6th April Evening Shift",
                "subTitle": "Electromagnetic Induction • Physics",
                "excerpt": "A square loop of side 2 cm is placed in a time varying magnetic field with magnitude as $B=0.4 \\sin (300 t)$ Tesla. The normal to the plane of loop makes an angle of $60^{\\circ}$ with the field. The maximum induced emf produced in the loop ..."
              },
              "hi": {
                "title": "JEE Main 2026 (Online) 6th April Evening Shift",
                "subTitle": "Electromagnetic Induction • Physics",
                "excerpt": "भुजा 2 cm वाला एक वर्गाकार पाश $B=0.4 \\sin (300 t)$ Tesla परिमाण के एक समय परिवर्ती चुम्बकीय क्षेत्र में रखा है। पाश के तल पर अभिलम्ब, क्षेत्र के साथ $60^{\\circ}$ का कोण बनाता है। पाश में उत्पन्न अधिकतम प्रेरित emf $\\_\\_\\_\\_$ mV है।"
              }
            },
            "questionId": "mnsik8ge",
            "from": "pq"
          },
          {
            "question_id": "mnsik8fn",
            "chapter": "magnetics",
            "chapterGroup": "electricity",
            "country": "in",
            "difficulty": "medium",
            "exam": "jee-main",
            "examGroup": "jee",
            "languages": [
              "en",
              "hi"
            ],
            "marks": 4,
            "negMarks": 1,
            "paperId": "jee-main-2026-online-6th-april-evening-shift",
            "paperTitle": "JEE Main 2026 (Online) 6th April Evening Shift",
            "permalink": "pa-current-of-30-a-each-flows-in-opposite-directions-in-tw-jee-main-physics-units-and-measurements-m6zrkhiaoi5aly1o",
            "question": {
              "en": {
                "comprehension": null,
                "direction": null,
                "content": "<p>A current of 30 A each flows in opposite directions in two conducting wires, placed parallel to each other at a distance of 8 cm . The magnetic field at the mid point between the two wires is $\\_\\_\\_\\_$ $\\mu \\mathrm{T}$.</p>\n<p>$$ \\left(\\frac{\\mu_{\\mathrm{o}}}{4 \\pi}=10^{-7} \\mathrm{~N} / \\mathrm{A}^2\\right) $$</p>\n",
                "options": [
                  {
                    "identifier": "A",
                    "content": "<p>30</p>\n"
                  },
                  {
                    "identifier": "B",
                    "content": "<p>300</p>\n"
                  },
                  {
                    "identifier": "C",
                    "content": "<p>150</p>\n"
                  },
                  {
                    "identifier": "D",
                    "content": "<p>0.0</p>"
                  }
                ],
                "explanation": "<p>According to the Ampere's circuital Law, the magnetic field B at a distance r from an infinitely long straight wire carrying current I is :</p>\n<p>$$ \\oint \\overrightarrow{\\mathrm{B}} \\cdot \\mathrm{~d} \\overrightarrow{\\mathrm{l}}=\\mu_0 \\mathrm{I} $$</p>\n<p>For a circular path of radius $r$ :</p>\n<p>$$ B(2 \\pi r)=\\mu_0 I \\Rightarrow B=\\frac{\\mu_0 I}{2 \\pi r} $$</p>\n<p>Let the wires be $\\mathrm{W}_1$ and $\\mathrm{W}_2$ separated by $\\mathrm{d}=8 \\mathrm{~cm}$. The midpoint is at $\\mathrm{r}=4 \\mathrm{~cm}=0.04 \\mathrm{~m}$ from each wire.</p>\n<p>Wire 1 carries current along out of the page. Using the right-hand rule, the field $\\mathrm{B}_1$ at the midpoint points along $y$-axis.</p>\n<p>Wire 2 carries current along into the page. Using the right-hand rule, the field $\\mathrm{B}_2$ at the midpoint also points along y -axis.</p>\n<p><img alt=\"JEE Main 2026 (Online) 6th April Evening Shift Physics - Magnetic Effect of Current Question 20 English Explanation\" src=\"https://app-content.cdn.examgoal.net/fly/@width/image/6y3zli1mo4eqkm9/3f12e608-ead2-4f92-b16a-cfc7634b41d6/5e101510-3b2f-11f1-8c42-c7a7a182458c/file-6y3zli1mo4eqkma.png?format=png\" data-orsrc=\"https://app-content.cdn.examgoal.net/image/6y3zli1mo4eqkm9/3f12e608-ead2-4f92-b16a-cfc7634b41d6/5e101510-3b2f-11f1-8c42-c7a7a182458c/file-6y3zli1mo4eqkma.png\" loading=\"lazy\" style=\"max-width:100%;height:auto;display:block;margin:0 auto;max-height:40vh;vertical-align:baseline\"></p>\n<p>Since both fields point in the same direction, the net magnetic field $\\mathrm{B}_{\\text {net }}=\\mathrm{B}_1+\\mathrm{B}_2$.</p>\n<p>The current in the wires are given as $\\mathrm{I}_1=\\mathrm{I}_2=30 \\mathrm{~A}$ and $\\mathrm{r}=0.04 \\mathrm{~m}$ :</p>\n<p>$$ B_1=B_2=\\frac{\\mu_0 I}{2 \\pi r}=2 \\times\\left(\\frac{\\mu_0}{4 \\pi}\\right) \\frac{I}{r} $$</p>\n<p>$$\\Rightarrow $$ $\\mathrm{B}_1=\\mathrm{B}_2=2 \\times 10^{-7} \\times \\frac{30}{0.04}=2 \\times 10^{-7} \\times 750=15 \\times 10^{-5} \\mathrm{~T}$</p>\n<p>$$\\Rightarrow $$ $B_{\\text {net }}=15 \\times 10^{-5}+15 \\times 10^{-5}=30 \\times 10^{-5} \\mathrm{~T}$</p>\n<p>$$\\Rightarrow $$ $$ \\mathrm{B}_{\\mathrm{net}}=300 \\times 10^{-6} \\mathrm{~T}=300 \\mu \\mathrm{~T} $$</p>\n<p>Therefore, the magnitude of magnetic field at the midpoint is $300 \\mu \\mathrm{~T}$. </p>\n<p>Thus, the correct option is (B).</p>"
              },
              "hi": {
                "direction": null,
                "comprehension": null,
                "content": "<p>परस्पर 8 cm की दूरी पर समानान्तर रूप से स्थित दो चालक तारों में प्रत्येक में 30 A की धारा विपरीत दिशाओं में प्रवाहित है। दो तारों के बीच मध्य बिंदु पर चुम्बकीय क्षेत्र $\\_\\_\\_\\_$ $\\mu \\mathrm{T}$ है।</p>\n<p>$$ \\left(\\frac{\\mu_{\\mathrm{o}}}{4 \\pi}=10^{-7} \\mathrm{~N} / \\mathrm{A}^2\\right) $$</p>",
                "options": [
                  {
                    "identifier": "A",
                    "content": "<p>30</p>\n"
                  },
                  {
                    "identifier": "B",
                    "content": "<p>300</p>\n"
                  },
                  {
                    "identifier": "C",
                    "content": "<p>150</p>\n"
                  },
                  {
                    "identifier": "D",
                    "content": "<p>0.0</p>"
                  }
                ],
                "explanation": "<p>ऐम्पियर के परिपथीय नियम (Ampere's circuital Law) के अनुसार, धारा I प्रवाहित करने वाले एक अनंत लम्बाई के सीधे तार से r दूरी पर चुंबकीय क्षेत्र B है :</p>\n<p>$$ \\oint \\overrightarrow{\\mathrm{B}} \\cdot \\mathrm{~d} \\overrightarrow{\\mathrm{l}}=\\mu_0 \\mathrm{I} $$</p>\n<p>त्रिज्या $r$ वाले एक वृत्ताकार पथ के लिए :</p>\n<p>$$ B(2 \\pi r)=\\mu_0 I \\Rightarrow B=\\frac{\\mu_0 I}{2 \\pi r} $$</p>\n<p>मान लीजिए कि तार $\\mathrm{W}_1$ और $\\mathrm{W}_2$ हैं जिनके बीच की दूरी $\\mathrm{d}=8 \\mathrm{~cm}$ है। मध्य बिंदु प्रत्येक तार से $\\mathrm{r}=4 \\mathrm{~cm}=0.04 \\mathrm{~m}$ की दूरी पर है।</p>\n<p>तार 1 में धारा पृष्ठ से बाहर की ओर प्रवाहित हो रही है। दाहिने हाथ के नियम का उपयोग करने पर, मध्य बिंदु पर क्षेत्र $\\mathrm{B}_1$, $y$-अक्ष की दिशा में होता है।</p>\n<p>तार 2 में धारा पृष्ठ के अंदर की ओर प्रवाहित हो रही है। दाहिने हाथ के नियम का उपयोग करने पर, मध्य बिंदु पर क्षेत्र $\\mathrm{B}_2$ भी y -अक्ष की दिशा में होता है।</p>\n<p><img alt=\"JEE Main 2026 (Online) 6th April Evening Shift Physics - Magnetic Effect of Current Question 20 Hindi Explanation\" src=\"https://app-content.cdn.examgoal.net/fly/@width/image/6y3zli1mo4eqkm9/3f12e608-ead2-4f92-b16a-cfc7634b41d6/5e101510-3b2f-11f1-8c42-c7a7a182458c/file-6y3zli1mo4eqkma.png?format=png\" data-orsrc=\"https://app-content.cdn.examgoal.net/image/6y3zli1mo4eqkm9/3f12e608-ead2-4f92-b16a-cfc7634b41d6/5e101510-3b2f-11f1-8c42-c7a7a182458c/file-6y3zli1mo4eqkma.png\" loading=\"lazy\" style=\"max-width:100%;height:auto;display:block;margin:0 auto;max-height:40vh;vertical-align:baseline\"></p>\n<p>चूँकि दोनों क्षेत्र एक ही दिशा में हैं, अतः कुल चुंबकीय क्षेत्र $\\mathrm{B}_{\\text {net }}=\\mathrm{B}_1+\\mathrm{B}_2$ होगा।</p>\n<p>तारों में धारा $\\mathrm{I}_1=\\mathrm{I}_2=30 \\mathrm{~A}$ और $\\mathrm{r}=0.04 \\mathrm{~m}$ दी गई है :</p>\n<p>$$ B_1=B_2=\\frac{\\mu_0 I}{2 \\pi r}=2 \\times\\left(\\frac{\\mu_0}{4 \\pi}\\right) \\frac{I}{r} $$</p>\n<p>$$\\Rightarrow $$ $\\mathrm{B}_1=\\mathrm{B}_2=2 \\times 10^{-7} \\times \\frac{30}{0.04}=2 \\times 10^{-7} \\times 750=15 \\times 10^{-5} \\mathrm{~T}$</p>\n<p>$$\\Rightarrow $$ $B_{\\text {net }}=15 \\times 10^{-5}+15 \\times 10^{-5}=30 \\times 10^{-5} \\mathrm{~T}$</p>\n<p>$$\\Rightarrow $$ $$ \\mathrm{B}_{\\mathrm{net}}=300 \\times 10^{-6} \\mathrm{~T}=300 \\mu \\mathrm{~T} $$</p>\n<p>इसलिए, मध्य बिंदु पर चुंबकीय क्षेत्र का परिमाण $300 \\mu \\mathrm{~T}$ है। </p>\n<p>अतः, सही विकल्प (B) है।</p>"
              }
            },
            "section": [
              "chapter",
              "paper"
            ],
            "subject": "physics",
            "timeAllotted": 144000,
            "topic": "biot-savarts-law-and-magnetic-field-due-to-current-carrying-wire",
            "type": "mcq",
            "year": 2026,
            "isOutOfSyllabus": false,
            "isBonus": false,
            "tags": [],
            "yearKey": "jee-main-2026-online-6th-april-evening-shift",
            "bookmark": {
              "en": {
                "title": "JEE Main 2026 (Online) 6th April Evening Shift",
                "subTitle": "Magnetics • Physics",
                "excerpt": "A current of 30 A each flows in opposite directions in two conducting wires, placed parallel to each other at a distance of 8 cm . The magnetic field at the mid point between the two wires is $\\_\\_\\_\\_$ $\\mu \\mathrm{T}$.\n$$ \\left(\\frac{\\mu_..."
              },
              "hi": {
                "title": "JEE Main 2026 (Online) 6th April Evening Shift",
                "subTitle": "Magnetics • Physics",
                "excerpt": "परस्पर 8 cm की दूरी पर समानान्तर रूप से स्थित दो चालक तारों में प्रत्येक में 30 A की धारा विपरीत दिशाओं में प्रवाहित है। दो तारों के बीच मध्य बिंदु पर चुम्बकीय क्षेत्र $\\_\\_\\_\\_$ $\\mu \\mathrm{T}$ है।\n$$ \\left(\\frac{\\mu_{\\mathrm{o}}}{4 \\pi}=..."
              }
            },
            "questionId": "mnsik8fn",
            "from": "pq"
          },
          {
            "question_id": "mnsik8ew",
            "chapter": "electrostatics",
            "chapterGroup": "electricity",
            "country": "in",
            "difficulty": "easy",
            "exam": "jee-main",
            "examGroup": "jee",
            "languages": [
              "en",
              "hi"
            ],
            "marks": 4,
            "negMarks": 1,
            "paperId": "jee-main-2026-online-6th-april-evening-shift",
            "paperTitle": "JEE Main 2026 (Online) 6th April Evening Shift",
            "permalink": "pthe-electric-potential-as-a-function-of-x-y-is-given-b-jee-main-physics-units-and-measurements-opzzxikxbuoch7vy",
            "question": {
              "en": {
                "comprehension": null,
                "direction": null,
                "content": "<p>The electric potential as a function of $x, y$ is given by $V=5\\left(x^2-y^2\\right) V$. The electric field at a point $(2,3) \\mathrm{m}$ is $\\_\\_\\_\\_$ $\\mathrm{V} / \\mathrm{m}$.</p>\n",
                "options": [
                  {
                    "identifier": "A",
                    "content": "<p>$(-20 \\hat{i}+30 \\hat{j})$</p>\n"
                  },
                  {
                    "identifier": "B",
                    "content": "<p>$(20 \\hat{i}-30 \\hat{j})$</p>\n"
                  },
                  {
                    "identifier": "C",
                    "content": "<p>$(20 \\hat{i}+45 \\hat{j})$</p>\n"
                  },
                  {
                    "identifier": "D",
                    "content": "<p>$(-4 \\hat{i}+6 \\hat{j})$</p>"
                  }
                ],
                "explanation": "<p>The electric field is the negative gradient of the potential:</p>\n<p>$$\\vec E = -\\nabla V = -\\left(\\dfrac{\\partial V}{\\partial x}\\,\\hat i + \\dfrac{\\partial V}{\\partial y}\\,\\hat j\\right)$$</p>\n<p>With $V = 5x^2 - 5y^2$:</p>\n<p>$$E_x = -\\dfrac{\\partial V}{\\partial x} = -10x, \\qquad E_y = -\\dfrac{\\partial V}{\\partial y} = -(-10y) = 10y$$</p>\n<p>At $(2,\\ 3)\\ \\text{m}$: $E_x = -10(2) = -20\\ \\text{V m}^{-1}$ and $E_y = 10(3) = 30\\ \\text{V m}^{-1}$.</p>\n<p>$$\\vec E = (-20\\,\\hat i + 30\\,\\hat j)\\ \\text{V m}^{-1}$$</p>\n<p>Hence, the correct option is (A).</p>"
              },
              "hi": {
                "direction": null,
                "comprehension": null,
                "content": "<p>$x, y$ के एक फलन के रूप में वैद्युत विभव $V=5\\left(x^2-y^2\\right) \\mathrm{V}$ द्वारा व्यक्त है। एक बिंदु $(2,3) \\mathrm{m}$ पर वैद्युत क्षेत्र</p>\n<p>$\\_\\_\\_\\_$ $\\mathrm{V} / \\mathrm{m}$ है।</p>\n\n\n\n",
                "options": [
                  {
                    "identifier": "A",
                    "content": "<p>$(-20 \\hat{i}+30 \\hat{j})$</p>"
                  },
                  {
                    "identifier": "B",
                    "content": "<p>$(20 \\hat{i}-30 \\hat{j})$</p>"
                  },
                  {
                    "identifier": "C",
                    "content": "<p>$(20 \\hat{i}+45 \\hat{j})$</p>"
                  },
                  {
                    "identifier": "D",
                    "content": "<p>$(-4 \\hat{i}+6 \\hat{j})$</p>"
                  }
                ],
                "explanation": "<p>वैद्युत क्षेत्र, विभव के ऋणात्मक प्रवणता के बराबर होता है:</p>\n<p>$$\\vec E = -\\nabla V = -\\left(\\dfrac{\\partial V}{\\partial x}\\,\\hat i + \\dfrac{\\partial V}{\\partial y}\\,\\hat j\\right)$$</p>\n<p>$V = 5x^2 - 5y^2$ के साथ:</p>\n<p>$$E_x = -\\dfrac{\\partial V}{\\partial x} = -10x, \\qquad E_y = -\\dfrac{\\partial V}{\\partial y} = -(-10y) = 10y$$</p>\n<p>$(2,\\ 3)\\ \\text{m}$ पर: $E_x = -10(2) = -20\\ \\text{V m}^{-1}$ तथा $E_y = 10(3) = 30\\ \\text{V m}^{-1}$।</p>\n<p>$$\\vec E = (-20\\,\\hat i + 30\\,\\hat j)\\ \\text{V m}^{-1}$$</p>\n<p>अतः, सही विकल्प (A) है।</p>"
              }
            },
            "section": [
              "chapter",
              "paper"
            ],
            "subject": "physics",
            "timeAllotted": 144000,
            "topic": "electric-potential-energy-and-electric-potential",
            "type": "mcq",
            "year": 2026,
            "isOutOfSyllabus": false,
            "isBonus": false,
            "tags": [],
            "yearKey": "jee-main-2026-online-6th-april-evening-shift",
            "bookmark": {
              "en": {
                "title": "JEE Main 2026 (Online) 6th April Evening Shift",
                "subTitle": "Electrostatics • Physics",
                "excerpt": "The electric potential as a function of $x, y$ is given by $V=5\\left(x^2-y^2\\right) V$. The electric field at a point $(2,3) \\mathrm{m}$ is $\\_\\_\\_\\_$ $\\mathrm{V} / \\mathrm{m}$.\n"
              },
              "hi": {
                "title": "JEE Main 2026 (Online) 6th April Evening Shift",
                "subTitle": "Electrostatics • Physics",
                "excerpt": "$x, y$ के एक फलन के रूप में वैद्युत विभव $V=5\\left(x^2-y^2\\right) \\mathrm{V}$ द्वारा व्यक्त है। एक बिंदु $(2,3) \\mathrm{m}$ पर वैद्युत क्षेत्र\n$\\_\\_\\_\\_$ $\\mathrm{V} / \\mathrm{m}$ है।\n\n\n\n"
              }
            },
            "questionId": "mnsik8ew",
            "from": "pq"
          },
          {
            "question_id": "mnsik8e2",
            "chapter": "simple-harmonic-motion",
            "chapterGroup": "mechanics",
            "country": "in",
            "difficulty": "medium",
            "exam": "jee-main",
            "examGroup": "jee",
            "languages": [
              "en",
              "hi"
            ],
            "marks": 4,
            "negMarks": 1,
            "paperId": "jee-main-2026-online-6th-april-evening-shift",
            "paperTitle": "JEE Main 2026 (Online) 6th April Evening Shift",
            "permalink": "pa-spring-stretches-by-2-mm-when-it-is-loaded-with-a-mass-jee-main-physics-units-and-measurements-yq4l5esguojvernu",
            "question": {
              "en": {
                "comprehension": null,
                "direction": null,
                "content": "<p>A spring stretches by 2 mm when it is loaded with a mass of 200 g . From equilibrium position the mass is further pulled down by 2 mm and released. The frequency associated with the system and maximum energy in the spring are $\\_\\_\\_\\_$ Hz and $\\_\\_\\_\\_$ J, respectively.</p>\n<p>(Take $\\mathrm{g}=10 \\mathrm{~m} / \\mathrm{s}^2$ )</p>",
                "options": [
                  {
                    "identifier": "A",
                    "content": "<p>$\\frac{5 \\sqrt{50}}{\\pi}$ and $8 \\times 10^{-3}$</p>\n"
                  },
                  {
                    "identifier": "B",
                    "content": "<p>$\\frac{5 \\sqrt{50}}{\\pi}$ and 8</p>\n"
                  },
                  {
                    "identifier": "C",
                    "content": "<p>$10 \\sqrt{50}$ and $2 \\times 10^{-3}$</p>\n"
                  },
                  {
                    "identifier": "D",
                    "content": "<p>$\\frac{5 \\sqrt{50}}{\\pi}$ and $16 \\times 10^{-3}$</p>"
                  }
                ],
                "explanation": "<p><img alt=\"JEE Main 2026 (Online) 6th April Evening Shift Physics - Simple Harmonic Motion Question 13 English Explanation\" src=\"https://app-content.cdn.examgoal.net/fly/@width/image/6y3zli1mo4ehkgz/8e080094-414e-4dc2-a5a2-109972cafdb1/63aad330-3b2e-11f1-8c42-c7a7a182458c/file-6y3zli1mo4ehkh0.webp?format=png\" data-orsrc=\"https://app-content.cdn.examgoal.net/image/6y3zli1mo4ehkgz/8e080094-414e-4dc2-a5a2-109972cafdb1/63aad330-3b2e-11f1-8c42-c7a7a182458c/file-6y3zli1mo4ehkh0.webp\" loading=\"lazy\" style=\"max-width:100%;height:auto;display:block;margin:0 auto;max-height:40vh;vertical-align:baseline\">When the mass is at rest (equilibrium), the downward gravitational force is balanced by the upward spring force.</p>\n<p>$$ \\mathrm{mg}=\\mathrm{kx}_0 $$</p>\n<p>Where, mass of the suspended load is $\\mathrm{m}=200 \\mathrm{~g}=0.2 \\mathrm{~kg}$,</p>\n<p>The acceleration due to gravity is $\\mathrm{g}=10 \\mathrm{~m} / \\mathrm{s}^2$,</p>\n<p>The extension in spring at equilibrium position is $x_0=2 \\mathrm{~mm}=2 \\times 10^{-3} \\mathrm{~m}$</p>\n<p>Putting the values,</p>\n<p>$$ \\mathrm{k}=\\frac{\\mathrm{mg}}{\\mathrm{x}_0}=\\frac{0.2 \\times 10}{2 \\times 10^{-3}}=\\frac{2}{2} \\times 10^{3}=1000 \\mathrm{~N} / \\mathrm{m} $$</p>\n<p>The angular frequency ( $\\omega$ ) of a mass-spring system is derived from the restoration force $\\mathrm{F}=-\\mathrm{kx}$.</p>\n<p>Since $\\mathrm{F}=\\mathrm{ma}$, we have $\\mathrm{ma}+\\mathrm{kx}=0$,</p>\n<p>$$ \\omega=\\sqrt{\\frac{\\mathrm{k}}{\\mathrm{~m}}} $$</p>\n<p>The linear frequency is $f=\\frac{\\omega}{2 \\pi}$ :</p>\n<p>$$ \\mathrm{f}=\\frac{1}{2 \\pi} \\sqrt{\\frac{1000}{0.2}}=\\frac{1}{2 \\pi} \\sqrt{5000} $$</p>\n<p>$$\\Rightarrow $$ $$ \\mathrm{f}=\\frac{1}{2 \\pi} \\sqrt{100 \\times 50}=\\frac{10 \\sqrt{50}}{2 \\pi}=\\frac{5 \\sqrt{50}}{\\pi} \\mathrm{~Hz} $$</p>\n<p>The mass is pulled down a further 2 mm from equilibrium and released. This additional displacement is the amplitude (A).</p>\n<p>$$ A=2 \\mathrm{~mm}=2 \\times 10^{-3} \\mathrm{~m} $$</p>\n<p>The maximum energy in the spring is at the point of maximum extension, i.e., $x_{\\max }=4 \\mathrm{~mm}=4 \\times 10^{-3} \\mathrm{~m}$</p>\n<p>$$ \\mathrm{E}=\\frac{1}{2} \\mathrm{kx}_{\\max }^2 $$</p>\n<p>$$\\Rightarrow $$ $E=\\frac{1}{2} \\times 1000 \\times\\left(4 \\times 10^{-3}\\right)^2$</p>\n<p>$$\\Rightarrow $$ $$ \\mathrm{E}=500 \\times\\left(16 \\times 10^{-6}\\right)=8000 \\times 10^{-6}=8 \\times 10^{-3} \\mathrm{~J} $$</p>\n<p>Therefore, the frequency associated with the system is $\\frac{5 \\sqrt{50}}{\\pi} \\mathrm{~Hz}$ and the maximum energy in the spring is $8 \\times 10^{-3} \\mathrm{~J}$. </p>\n<p>Thus, the correct option is (A).</p>"
              },
              "hi": {
                "direction": null,
                "comprehension": null,
                "content": "<p>200 g के द्रव्यमान से उद्भारित किये जाने पर एक कमानी में तनन 2 mm है। संतुलन स्थिति से द्रव्यमान को 2 mm और नीचे खींचके छोड़ दिया जाता है। इस तंत्र से संबंधित आवृत्ति तथा कमानी में महत्तम ऊर्जा क्रमशः $\\_\\_\\_\\_$ Hz तथा</p>\n<p>$\\_\\_\\_\\_$ J हैं। $\\left(\\mathrm{g}=10 \\mathrm{~m} / \\mathrm{s}^2\\right.$ लीजिये)</p>\n",
                "options": [
                  {
                    "identifier": "A",
                    "content": "<p>$\\frac{5 \\sqrt{50}}{\\pi}$ तथा $8 \\times 10^{-3}$</p>"
                  },
                  {
                    "identifier": "B",
                    "content": "<p>$\\frac{5 \\sqrt{50}}{\\pi}$ तथा 8</p>\n"
                  },
                  {
                    "identifier": "C",
                    "content": "<p>$10 \\sqrt{50}$ तथा $2 \\times 10^{-3}$</p>"
                  },
                  {
                    "identifier": "D",
                    "content": "<p>$\\frac{5 \\sqrt{50}}{\\pi}$ तथा $16 \\times 10^{-3}$</p>"
                  }
                ],
                "explanation": "<p><img alt=\"JEE Main 2026 (Online) 6th April Evening Shift Physics - Simple Harmonic Motion Question 13 Hindi Explanation\" src=\"https://app-content.cdn.examgoal.net/fly/@width/image/6y3zli1mo4ehkgz/8e080094-414e-4dc2-a5a2-109972cafdb1/63aad330-3b2e-11f1-8c42-c7a7a182458c/file-6y3zli1mo4ehkh0.webp?format=png\" data-orsrc=\"https://app-content.cdn.examgoal.net/image/6y3zli1mo4ehkgz/8e080094-414e-4dc2-a5a2-109972cafdb1/63aad330-3b2e-11f1-8c42-c7a7a182458c/file-6y3zli1mo4ehkh0.webp\" loading=\"lazy\" style=\"max-width:100%;height:auto;display:block;margin:0 auto;max-height:40vh;vertical-align:baseline\">जब द्रव्यमान विरामावस्था (साम्यावस्था) में होता है, तो नीचे की ओर लगने वाला गुरुत्वाकर्षण बल ऊपर की ओर लगने वाले स्प्रिंग बल द्वारा संतुलित होता है।</p>\n<p>$$ \\mathrm{mg}=\\mathrm{kx}_0 $$</p>\n<p>जहाँ, लटके हुए भार का द्रव्यमान $\\mathrm{m}=200 \\mathrm{~g}=0.2 \\mathrm{~kg}$ है,</p>\n<p>गुरुत्वीय त्वरण $\\mathrm{g}=10 \\mathrm{~m} / \\mathrm{s}^2$ है,</p>\n<p>साम्यावस्था में स्प्रिंग में प्रसार $x_0=2 \\mathrm{~mm}=2 \\times 10^{-3} \\mathrm{~m}$ है,</p>\n<p>मानों को रखने पर,</p>\n<p>$$ \\mathrm{k}=\\frac{\\mathrm{mg}}{\\mathrm{x}_0}=\\frac{0.2 \\times 10}{2 \\times 10^{-3}}=\\frac{2}{2} \\times 10^{3}=1000 \\mathrm{~N} / \\mathrm{m} $$</p>\n<p>द्रव्यमान-स्प्रिंग निकाय की कोणीय आवृत्ति ( $\\omega$ ) प्रत्यानयन बल $\\mathrm{F}=-\\mathrm{kx}$ से व्युत्पन्न की जाती है।</p>\n<p>चूँकि $\\mathrm{F}=\\mathrm{ma}$, इसलिए हमारे पास $\\mathrm{ma}+\\mathrm{kx}=0$ है,</p>\n<p>$$ \\omega=\\sqrt{\\frac{\\mathrm{k}}{\\mathrm{~m}}} $$</p>\n<p>रैखीय आवृत्ति $f=\\frac{\\omega}{2 \\pi}$ है:</p>\n<p>$$ \\mathrm{f}=\\frac{1}{2 \\pi} \\sqrt{\\frac{1000}{0.2}}=\\frac{1}{2 \\pi} \\sqrt{5000} $$</p>\n<p>$$ \\Rightarrow $$ $$ \\mathrm{f}=\\frac{1}{2 \\pi} \\sqrt{100 \\times 50}=\\frac{10 \\sqrt{50}}{2 \\pi}=\\frac{5 \\sqrt{50}}{\\pi} \\mathrm{~Hz} $$</p>\n<p>द्रव्यमान को साम्यावस्था से 2 mm और नीचे खींचा जाता है और छोड़ दिया जाता है। यह अतिरिक्त विस्थापन आयाम (A) है।</p>\n<p>$$ A=2 \\mathrm{~mm}=2 \\times 10^{-3} \\mathrm{~m} $$</p>\n<p>स्प्रिंग में अधिकतम ऊर्जा अधिकतम प्रसार के बिंदु पर होती है, अर्थात् $x_{\\max }=4 \\mathrm{~mm}=4 \\times 10^{-3} \\mathrm{~m}$</p>\n<p>$$ \\mathrm{E}=\\frac{1}{2} \\mathrm{kx}_{\\max }^2 $$</p>\n<p>$$ \\Rightarrow $$ $E=\\frac{1}{2} \\times 1000 \\times\\left(4 \\times 10^{-3}\\right)^2$</p>\n<p>$$ \\Rightarrow $$ $$ \\mathrm{E}=500 \\times\\left(16 \\times 10^{-6}\\right)=8000 \\times 10^{-6}=8 \\times 10^{-3} \\mathrm{~J} $$</p>\n<p>इसलिए, निकाय से संबंधित आवृत्ति $\\frac{5 \\sqrt{50}}{\\pi} \\mathrm{~Hz}$ है और स्प्रिंग में अधिकतम ऊर्जा $8 \\times 10^{-3} \\mathrm{~J}$ है। </p>\n<p>अतः सही विकल्प (A) है।</p>"
              }
            },
            "section": [
              "chapter",
              "paper"
            ],
            "subject": "physics",
            "timeAllotted": 144000,
            "topic": "some-systems-of-executing-shm",
            "type": "mcq",
            "year": 2026,
            "isOutOfSyllabus": false,
            "isBonus": false,
            "tags": [],
            "yearKey": "jee-main-2026-online-6th-april-evening-shift",
            "bookmark": {
              "en": {
                "title": "JEE Main 2026 (Online) 6th April Evening Shift",
                "subTitle": "Simple Harmonic Motion • Physics",
                "excerpt": "A spring stretches by 2 mm when it is loaded with a mass of 200 g . From equilibrium position the mass is further pulled down by 2 mm and released. The frequency associated with the system and maximum energy in the spring are $\\_\\_\\_\\_$ Hz ..."
              },
              "hi": {
                "title": "JEE Main 2026 (Online) 6th April Evening Shift",
                "subTitle": "Simple Harmonic Motion • Physics",
                "excerpt": "200 g के द्रव्यमान से उद्भारित किये जाने पर एक कमानी में तनन 2 mm है। संतुलन स्थिति से द्रव्यमान को 2 mm और नीचे खींचके छोड़ दिया जाता है। इस तंत्र से संबंधित आवृत्ति तथा कमानी में महत्तम ऊर्जा क्रमशः $\\_\\_\\_\\_$ Hz तथा\n$\\_\\_\\_\\_$ J हैं। $\\l..."
              }
            },
            "questionId": "mnsik8e2",
            "from": "pq"
          },
          {
            "question_id": "mnsik8d8",
            "chapter": "kinetic-theory-of-gases",
            "chapterGroup": "mechanics",
            "country": "in",
            "difficulty": "easy",
            "exam": "jee-main",
            "examGroup": "jee",
            "languages": [
              "en",
              "hi"
            ],
            "marks": 4,
            "negMarks": 1,
            "paperId": "jee-main-2026-online-6th-april-evening-shift",
            "paperTitle": "JEE Main 2026 (Online) 6th April Evening Shift",
            "permalink": "pif-2-mole-of-an-ideal-monoatomic-gas-at-temperature-t-jee-main-physics-units-and-measurements-sqlhjp3xrgi4gmep",
            "question": {
              "en": {
                "comprehension": null,
                "direction": null,
                "content": "<p>If 2 mole of an ideal monoatomic gas at temperature $T$, is mixed with 6 mole of another ideal monoatomic gas at temperature $2 T$ then the temperature of mixture is:</p>\n",
                "options": [
                  {
                    "identifier": "A",
                    "content": "<p>$\\frac{5}{2} T$</p>\n"
                  },
                  {
                    "identifier": "B",
                    "content": "<p>$\\frac{5}{4} T$</p>\n"
                  },
                  {
                    "identifier": "C",
                    "content": "<p>$\\frac{7}{2} T$</p>\n"
                  },
                  {
                    "identifier": "D",
                    "content": "<p>$\\frac{7}{4} T$</p>"
                  }
                ],
                "explanation": "<p>The internal energy $(U)$ of $n$ moles of an ideal gas at temperature $T$ is given by $U=n C_v T$, where $C_v$ is the molar specific heat at constant volume.</p>\n<p>For the mixture, total initial internal energy $\\mathrm{U}_{\\text {initial }}=\\mathrm{U}_1+\\mathrm{U}_2$</p>\n<p>Total final internal energy $\\mathrm{U}_{\\text {final }}=\\left(\\mathrm{n}_1+\\mathrm{n}_2\\right) \\mathrm{C}_{\\mathrm{v}, \\text { mix }} \\mathrm{T}_{\\text {mix }}$</p>\n<p>Since both gases are monoatomic, their molar specific heats are the same,</p>\n<p>$$ C_{v 1}=C_{v 2}=C_{v, \\operatorname{mix}}=\\frac{3}{2} R $$</p>\n<p>Therefore, using conservation of energy (total initial internal energy is equal to final internal energy).</p>\n<p>$$ \\mathrm{n}_1 \\mathrm{C}_{\\mathrm{v}} \\mathrm{~T}_1+\\mathrm{n}_2 \\mathrm{C}_{\\mathrm{v}} \\mathrm{~T}_2=\\left(\\mathrm{n}_1+\\mathrm{n}_2\\right) \\mathrm{C}_{\\mathrm{v}} \\mathrm{~T}_{\\operatorname{mix}} $$</p>\n<p>$$\\Rightarrow $$ $$ \\mathrm{T}_{\\mathrm{mix}}=\\frac{\\mathrm{n}_1 \\mathrm{~T}_1+\\mathrm{n}_2 \\mathrm{~T}_2}{\\left(\\mathrm{n}_1+\\mathrm{n}_2\\right)} $$</p>\n<p>Moles of first gas is $\\mathrm{n}_1=2$</p>\n<p>Temperature of first gas is $\\mathrm{T}_1=\\mathrm{T}$</p>\n<p>Moles of second gas $\\mathrm{n}_2=6$</p>\n<p>Temperature of second gas $\\mathrm{T}_2=2 \\mathrm{~T}$</p>\n<p>On substituting the values into expression for the temperature of mixture,</p>\n<p>$$ \\mathrm{T}_{\\mathrm{mix}}=\\frac{(2 \\times \\mathrm{T})+(6 \\times 2 \\mathrm{~T})}{2+6} $$</p>\n<p>$$\\Rightarrow $$ $\\mathrm{T}_{\\operatorname{mix}}=\\frac{2 \\mathrm{~T}+12 \\mathrm{~T}}{8}$</p>\n<p>$$\\Rightarrow $$ $\\mathrm{T}_{\\mathrm{mix}}=\\frac{14 \\mathrm{~T}}{8}$</p>\n<p>$$\\Rightarrow $$ $$ \\mathrm{T}_{\\mathrm{mix}}=\\frac{7}{4} \\mathrm{~T} $$</p>\n<p>Therefore, the correct option is (D).</p>"
              },
              "hi": {
                "direction": null,
                "comprehension": null,
                "content": "<p>यदि तापमान $T$ पर एक एकपरमाणुक आदर्श गैस के 2 मोलों को, तापमान $2 T$ पर एक अन्य एकपरमाणुक आदर्श गैस के 6 मोलों के साथ मिश्रित किया जाता है, तो मिश्रण का तापमान $\\_\\_\\_\\_$ है।</p>\n",
                "options": [
                  {
                    "identifier": "A",
                    "content": "<p>$\\frac{5}{2} T$</p>\n\n"
                  },
                  {
                    "identifier": "B",
                    "content": "<p>$\\frac{5}{4} T$</p>"
                  },
                  {
                    "identifier": "C",
                    "content": "<p>$\\frac{7}{2} T$</p>"
                  },
                  {
                    "identifier": "D",
                    "content": "<p>$\\frac{7}{4} T$</p>"
                  }
                ],
                "explanation": "<p>तापमान $T$ पर एक आदर्श गैस के $n$ मोल की आंतरिक ऊर्जा $(U)$, $U=n C_v T$ द्वारा दी जाती है, जहाँ $C_v$ नियत आयतन पर मोलर विशिष्ट ऊष्मा है।</p>\n<p>मिश्रण के लिए, कुल प्रारंभिक आंतरिक ऊर्जा $\\mathrm{U}_{\\text {initial }}=\\mathrm{U}_1+\\mathrm{U}_2$</p>\n<p>कुल अंतिम आंतरिक ऊर्जा $\\mathrm{U}_{\\text {final }}=\\left(\\mathrm{n}_1+\\mathrm{n}_2\\right) \\mathrm{C}_{\\mathrm{v}, \\text { mix }} \\mathrm{T}_{\\text {mix }}$</p>\n<p>चूँकि दोनों गैसें एकपरमाणुक हैं, इसलिए इनकी मोलर विशिष्ट ऊष्माएँ समान हैं,</p>\n<p>$$ C_{v 1}=C_{v 2}=C_{v, \\operatorname{mix}}=\\frac{3}{2} R $$</p>\n<p>इसलिए, ऊर्जा संरक्षण का उपयोग करने पर (कुल प्रारंभिक आंतरिक ऊर्जा, अंतिम आंतरिक ऊर्जा के बराबर होती है)।</p>\n<p>$$ \\mathrm{n}_1 \\mathrm{C}_{\\mathrm{v}} \\mathrm{~T}_1+\\mathrm{n}_2 \\mathrm{C}_{\\mathrm{v}} \\mathrm{~T}_2=\\left(\\mathrm{n}_1+\\mathrm{n}_2\\right) \\mathrm{C}_{\\mathrm{v}} \\mathrm{~T}_{\\operatorname{mix}} $$</p>\n<p>$$\\Rightarrow $$ $$ \\mathrm{T}_{\\mathrm{mix}}=\\frac{\\mathrm{n}_1 \\mathrm{~T}_1+\\mathrm{n}_2 \\mathrm{~T}_2}{\\left(\\mathrm{n}_1+\\mathrm{n}_2\\right)} $$</p>\n<p>पहली गैस के मोलों की संख्या $\\mathrm{n}_1=2$ है</p>\n<p>पहली गैस का तापमान $\\mathrm{T}_1=\\mathrm{T}$ है</p>\n<p>दूसरी गैस के मोलों की संख्या $\\mathrm{n}_2=6$ है</p>\n<p>दूसरी गैस का तापमान $\\mathrm{T}_2=2 \\mathrm{~T}$ है</p>\n<p>मिश्रण के तापमान के व्यंजक में इन मानों को रखने पर,</p>\n<p>$$ \\mathrm{T}_{\\mathrm{mix}}=\\frac{(2 \\times \\mathrm{T})+(6 \\times 2 \\mathrm{~T})}{2+6} $$</p>\n<p>$$\\Rightarrow $$ $\\mathrm{T}_{\\operatorname{mix}}=\\frac{2 \\mathrm{~T}+12 \\mathrm{~T}}{8}$</p>\n<p>$$\\Rightarrow $$ $\\mathrm{T}_{\\mathrm{mix}}=\\frac{14 \\mathrm{~T}}{8}$</p>\n<p>$$\\Rightarrow $$ $$ \\mathrm{T}_{\\mathrm{mix}}=\\frac{7}{4} \\mathrm{~T} $$</p>\n<p>अतः, सही विकल्प (D) है।</p>"
              }
            },
            "section": [
              "chapter",
              "paper"
            ],
            "subject": "physics",
            "timeAllotted": 144000,
            "topic": "law-of-equipartition-and-internal-energy",
            "type": "mcq",
            "year": 2026,
            "isOutOfSyllabus": false,
            "isBonus": false,
            "tags": [],
            "yearKey": "jee-main-2026-online-6th-april-evening-shift",
            "bookmark": {
              "en": {
                "title": "JEE Main 2026 (Online) 6th April Evening Shift",
                "subTitle": "Kinetic Theory of Gases • Physics",
                "excerpt": "If 2 mole of an ideal monoatomic gas at temperature $T$, is mixed with 6 mole of another ideal monoatomic gas at temperature $2 T$ then the temperature of mixture is:\n"
              },
              "hi": {
                "title": "JEE Main 2026 (Online) 6th April Evening Shift",
                "subTitle": "Kinetic Theory of Gases • Physics",
                "excerpt": "यदि तापमान $T$ पर एक एकपरमाणुक आदर्श गैस के 2 मोलों को, तापमान $2 T$ पर एक अन्य एकपरमाणुक आदर्श गैस के 6 मोलों के साथ मिश्रित किया जाता है, तो मिश्रण का तापमान $\\_\\_\\_\\_$ है।\n"
              }
            },
            "questionId": "mnsik8d8",
            "from": "pq"
          },
          {
            "question_id": "mnsik8bu",
            "chapter": "fluid-mechanics",
            "chapterGroup": "mechanics",
            "country": "in",
            "difficulty": "medium",
            "exam": "jee-main",
            "examGroup": "jee",
            "languages": [
              "en",
              "hi"
            ],
            "marks": 4,
            "negMarks": 1,
            "paperId": "jee-main-2026-online-6th-april-evening-shift",
            "paperTitle": "JEE Main 2026 (Online) 6th April Evening Shift",
            "permalink": "pa-cylindrical-vessel-of-40-cm-radius-is-completely-filled-jee-main-physics-units-and-measurements-qhsblq4dwavezssu",
            "question": {
              "en": {
                "comprehension": null,
                "direction": null,
                "content": "<p>A cylindrical vessel of 40 cm radius is completely filled with water and its capacity is $528 \\mathrm{dm}^3$ (dm : decimeter) The vessel is placed on a solid block of exactly same height as vessel. If a small hole is made at 70 cm below the top of water level, then horizontal range of water falling on the ground in the beginning is $\\_\\_\\_\\_$ cm .</p>",
                "options": [
                  {
                    "identifier": "A",
                    "content": "<p>$$ 120 \\sqrt{2} $$</p>"
                  },
                  {
                    "identifier": "B",
                    "content": "<p>$$ 140 \\sqrt{2} $$</p>"
                  },
                  {
                    "identifier": "C",
                    "content": "<p>$$ 140 \\sqrt{3} $$</p>"
                  },
                  {
                    "identifier": "D",
                    "content": "<p>$$ 120 \\sqrt{3} $$</p>"
                  }
                ],
                "explanation": "<p>The capacity is $V = 528\\ \\text{dm}^3 = 528 \\times 10^{3}\\ \\text{cm}^3$, and for a cylinder of radius $r = 40\\ \\text{cm}$ and height $H$, $V = \\pi r^2 H$.</p>\n<p>$$H = \\dfrac{528000}{\\dfrac{22}{7} \\times (40)^2} = 105\\ \\text{cm}$$</p>\n<p>The block has the same height $H$, and the hole is at depth $h = 70\\ \\text{cm}$ below the water surface, so the height of the hole above the ground is</p>\n<p>$$y = (H - h) + H = 2H - h = 210 - 70 = 140\\ \\text{cm}$$</p>\n<img alt=\"JEE Main 2026 (Online) 6th April Evening Shift Physics - Mechanical Properties of Fluids Question 14 English Explanation\" src=\"https://app-content.cdn.examgoal.net/fly/@width/image/6y3zli1mo46lewv/f6512848-0840-42d9-9086-db8a8c1b8a2b/8593cc00-3b0f-11f1-89dc-0d4686aaa9a3/file-6y3zli1mo46leww.webp?format=webp\" data-orsrc=\"https://app-content.cdn.examgoal.net/image/6y3zli1mo46lewv/f6512848-0840-42d9-9086-db8a8c1b8a2b/8593cc00-3b0f-11f1-89dc-0d4686aaa9a3/file-6y3zli1mo46leww.webp\" loading=\"lazy\" style=\"max-width:100%;height:auto;display:block;margin:0 auto;max-height:40vh;vertical-align:baseline\">\n<p>By Torricelli's law the water leaves the hole horizontally with speed $v = \\sqrt{2gh}$, and it takes time $t = \\sqrt{\\dfrac{2y}{g}}$ to fall through the height $y$.</p>\n<p>$$R = vt = \\sqrt{2gh} \\times \\sqrt{\\dfrac{2y}{g}} = 2\\sqrt{hy} = 2\\sqrt{70 \\times 140} = 140\\sqrt{2}\\ \\text{cm}$$</p>\n<p>Hence, the correct option is (B).</p>"
              },
              "hi": {
                "direction": null,
                "comprehension": null,
                "content": "<p>त्रिज्या 40 cm का एक बेलनाकार पात्र जल से पूर्णतः भरा है तथा इसका आयतन $528 \\mathrm{dm}^3(\\mathrm{dm}$ : डेसीमीटर) है। यह पात्र ठीक बराबर ऊँचाई के एक ठोस गुटके पर स्थित है। यदि जलस्तर के शीर्ष से 70 cm नीचे एक लघु छिद्र निर्मित किया जाता है, तो प्रारम्भ में भूतल पर जल के गिरने का क्षैतिज परास $\\_\\_\\_\\_$ cm है।</p>\n",
                "options": [
                  {
                    "identifier": "A",
                    "content": "<p>$120 \\sqrt{2}$</p>\n\n"
                  },
                  {
                    "identifier": "B",
                    "content": "<p>$140 \\sqrt{2}$</p>"
                  },
                  {
                    "identifier": "C",
                    "content": "<p>$140 \\sqrt{3}$</p>\n"
                  },
                  {
                    "identifier": "D",
                    "content": "<p>$120 \\sqrt{3}$</p>"
                  }
                ],
                "explanation": "<p>धारिता $V = 528\\ \\text{dm}^3 = 528 \\times 10^{3}\\ \\text{cm}^3$ है, तथा त्रिज्या $r = 40\\ \\text{cm}$ और ऊँचाई $H$ के बेलन के लिए, $V = \\pi r^2 H$।</p>\n<p>$$H = \\dfrac{528000}{\\dfrac{22}{7} \\times (40)^2} = 105\\ \\text{cm}$$</p>\n<p>गुटके की ऊँचाई भी $H$ है, तथा छिद्र जल की सतह से $h = 70\\ \\text{cm}$ गहराई पर है, अतः भूतल से छिद्र की ऊँचाई है</p>\n<p>$$y = (H - h) + H = 2H - h = 210 - 70 = 140\\ \\text{cm}$$</p>\n<img alt=\"JEE Main 2026 (Online) 6th April Evening Shift Physics - Mechanical Properties of Fluids Question 14 Hindi Explanation\" src=\"https://app-content.cdn.examgoal.net/fly/@width/image/6y3zli1mo46lewv/f6512848-0840-42d9-9086-db8a8c1b8a2b/8593cc00-3b0f-11f1-89dc-0d4686aaa9a3/file-6y3zli1mo46leww.webp?format=webp\" data-orsrc=\"https://app-content.cdn.examgoal.net/image/6y3zli1mo46lewv/f6512848-0840-42d9-9086-db8a8c1b8a2b/8593cc00-3b0f-11f1-89dc-0d4686aaa9a3/file-6y3zli1mo46leww.webp\" loading=\"lazy\" style=\"max-width:100%;height:auto;display:block;margin:0 auto;max-height:40vh;vertical-align:baseline\">\n<p>टॉरिसेली के नियम से जल छिद्र से क्षैतिज दिशा में चाल $v = \\sqrt{2gh}$ से निकलता है, तथा समय $t = \\sqrt{\\dfrac{2y}{g}}$ में यह ऊँचाई $y$ से गिरता है।</p>\n<p>$$R = vt = \\sqrt{2gh} \\times \\sqrt{\\dfrac{2y}{g}} = 2\\sqrt{hy} = 2\\sqrt{70 \\times 140} = 140\\sqrt{2}\\ \\text{cm}$$</p>\n<p>अतः, सही विकल्प (B) है।</p>"
              }
            },
            "section": [
              "chapter",
              "paper"
            ],
            "subject": "physics",
            "timeAllotted": 144000,
            "topic": "speed-of-efflux-and-applications-of-bernoulli",
            "type": "mcq",
            "year": 2026,
            "isOutOfSyllabus": false,
            "isBonus": false,
            "tags": [],
            "yearKey": "jee-main-2026-online-6th-april-evening-shift",
            "bookmark": {
              "en": {
                "title": "JEE Main 2026 (Online) 6th April Evening Shift",
                "subTitle": "Fluid Mechanics • Physics",
                "excerpt": "A cylindrical vessel of 40 cm radius is completely filled with water and its capacity is $528 \\mathrm{dm}^3$ (dm : decimeter) The vessel is placed on a solid block of exactly same height as vessel. If a small hole is made at 70 cm below the..."
              },
              "hi": {
                "title": "JEE Main 2026 (Online) 6th April Evening Shift",
                "subTitle": "Fluid Mechanics • Physics",
                "excerpt": "त्रिज्या 40 cm का एक बेलनाकार पात्र जल से पूर्णतः भरा है तथा इसका आयतन $528 \\mathrm{dm}^3(\\mathrm{dm}$ : डेसीमीटर) है। यह पात्र ठीक बराबर ऊँचाई के एक ठोस गुटके पर स्थित है। यदि जलस्तर के शीर्ष से 70 cm नीचे एक लघु छिद्र निर्मित किया जाता है..."
              }
            },
            "questionId": "mnsik8bu",
            "from": "pq"
          },
          {
            "question_id": "mnsik8ay",
            "chapter": "elasticity",
            "chapterGroup": "mechanics",
            "country": "in",
            "difficulty": "medium",
            "exam": "jee-main",
            "examGroup": "jee",
            "languages": [
              "en",
              "hi"
            ],
            "marks": 4,
            "negMarks": 1,
            "paperId": "jee-main-2026-online-6th-april-evening-shift",
            "paperTitle": "JEE Main 2026 (Online) 6th April Evening Shift",
            "permalink": "pfigure-represents-the-extension-delta-l-of-a-wire-of-jee-main-physics-units-and-measurements-ra30sim1he1sqdae",
            "question": {
              "en": {
                "comprehension": null,
                "direction": null,
                "content": "<p>Figure represents the extension $(\\Delta l)$ of a wire of length 1 meter, suspended from the ceiling of the room at one end with a load $W$ connected to the other end. If the cross-sectional area of the wire is $10^{-5} \\mathrm{~m}^2$ then the Young's modulus of the wire is $\\_\\_\\_\\_$ $\\mathrm{N} / \\mathrm{m}^2$.</p><img alt=\"JEE Main 2026 (Online) 6th April Evening Shift Physics - Mechanical Properties of Solids Question 18 English\" src=\"https://app-content.cdn.examgoal.net/fly/@width/image/6y3zli1mo46cgrx/4ed73f44-6df9-4818-b2ad-d5c9405650ee/8cbbb9d0-3b0e-11f1-89dc-0d4686aaa9a3/file-6y3zli1mo46cgry.png?format=png\" data-orsrc=\"https://app-content.cdn.examgoal.net/image/6y3zli1mo46cgrx/4ed73f44-6df9-4818-b2ad-d5c9405650ee/8cbbb9d0-3b0e-11f1-89dc-0d4686aaa9a3/file-6y3zli1mo46cgry.png\" loading=\"lazy\" style=\"max-width:100%;height:auto;display:block;margin:0 auto;max-height:40vh;vertical-align:baseline\">",
                "options": [
                  {
                    "identifier": "A",
                    "content": "<p>$$ 1.0 \\times 10^{11} $$</p>\n"
                  },
                  {
                    "identifier": "B",
                    "content": "<p>$$ 2.0 \\times 10^{10} $$</p>\n"
                  },
                  {
                    "identifier": "C",
                    "content": "<p>$$ 1.0 \\times 10^{10} $$</p>\n"
                  },
                  {
                    "identifier": "D",
                    "content": "<p>$$ 2.0 \\times 10^{11} $$</p>"
                  }
                ],
                "explanation": "<p>Young's Modulus (Y) is defined as the ratio of tensile stress to tensile strain within the elastic limit.</p>\n<p>Stress ( $\\sigma$ ) is force (W) per unit cross-sectional area (A).</p>\n<p>$$ \\sigma=\\frac{W}{A} $$</p>\n<p>Strain $(\\epsilon)$ is extension $(\\Delta \\mathrm{l})$ per unit original length $(\\mathrm{L})$.</p>\n<p>$$ \\epsilon=\\frac{\\Delta \\mathrm{l}}{\\mathrm{~L}} $$</p>\n<p>Thus, Young's Modulus is :</p>\n<p>$$ Y=\\frac{\\sigma}{\\epsilon}=\\frac{W / A}{\\Delta l / L} $$</p>\n<p>$$ \\mathrm{Y}=\\frac{\\mathrm{WL}}{\\mathrm{~A} \\Delta \\mathrm{l}} $$</p>\n<p>The original length is $\\mathrm{L}=1 \\mathrm{~m}$</p>\n<p>The cross-sectional area is $\\mathrm{A}=10^{-5} \\mathrm{~m}^2$</p>\n<p>From the graph, we need a pair of values for W and $\\Delta \\mathrm{l}$.</p>\n<p>Let's take $\\mathrm{W}=20 \\mathrm{~N}$ and the corresponding extension $\\Delta \\mathrm{l}=2 \\times 10^{-4} \\mathrm{~m}$.</p>\n<p><img alt=\"JEE Main 2026 (Online) 6th April Evening Shift Physics - Mechanical Properties of Solids Question 18 English Explanation\" src=\"https://app-content.cdn.examgoal.net/fly/@width/image/6y3zli1mo46emgl/ae48dd57-70c0-4594-b9bc-35b58c478776/c8be4650-3b0e-11f1-89dc-0d4686aaa9a3/file-6y3zli1mo46emgm.png?format=png\" data-orsrc=\"https://app-content.cdn.examgoal.net/image/6y3zli1mo46emgl/ae48dd57-70c0-4594-b9bc-35b58c478776/c8be4650-3b0e-11f1-89dc-0d4686aaa9a3/file-6y3zli1mo46emgm.png\" loading=\"lazy\" style=\"max-width:100%;height:auto;display:block;margin:0 auto;max-height:40vh;vertical-align:baseline\"></p>\n<p>Substituting the values in the expression for Young's modulus;</p>\n<p>$$ Y=\\frac{20 \\times 1}{10^{-5} \\times\\left(2 \\times 10^{-4}\\right)} $$</p>\n<p>$$\\Rightarrow $$ $Y=\\frac{20}{2 \\times 10^{-9}}$</p>\n<p>$$\\Rightarrow $$ $Y=10 \\times 10^9$</p>\n<p>$$ \\mathrm{Y}=1.0 \\times 10^{10} \\mathrm{~N} / \\mathrm{m}^2 $$</p>\n<p>Therefore, the Young's modulus of the wire is $1.0 \\times 10^{10} \\mathrm{~N} / \\mathrm{m}^2$. Thus, the correct option is (C).</p>"
              },
              "hi": {
                "direction": null,
                "comprehension": null,
                "content": "<p>चित्र में 1 मीटर लम्बाई के एक तार का विस्तार $(\\Delta l)$ दर्शाया गया है, जिसका एक सिरा कमरे की छत से निलंबित है और दूसरे पर $W$ लोड (उद्भार) योजित है। यदि तार की अनुप्रस्थ काट का क्षेत्रफल $10^{-5} \\mathrm{~m}^2$ है, तो तार का यंग गुणांक $\\_\\_\\_\\_$ $\\mathrm{N} / \\mathrm{m}^2$ है।</p><img alt=\"JEE Main 2026 (Online) 6th April Evening Shift Physics - Mechanical Properties of Solids Question 18 Hindi\" src=\"https://app-content.cdn.examgoal.net/fly/@width/image/6y3zli1mo46cgrx/4ed73f44-6df9-4818-b2ad-d5c9405650ee/8cbbb9d0-3b0e-11f1-89dc-0d4686aaa9a3/file-6y3zli1mo46cgry.png?format=png\" data-orsrc=\"https://app-content.cdn.examgoal.net/image/6y3zli1mo46cgrx/4ed73f44-6df9-4818-b2ad-d5c9405650ee/8cbbb9d0-3b0e-11f1-89dc-0d4686aaa9a3/file-6y3zli1mo46cgry.png\" loading=\"lazy\" style=\"max-width:100%;height:auto;display:block;margin:0 auto;max-height:40vh;vertical-align:baseline\">",
                "options": [
                  {
                    "identifier": "A",
                    "content": "<p>$1.0 \\times 10^{11}$</p>\n"
                  },
                  {
                    "identifier": "B",
                    "content": "<p>$2.0 \\times 10^{10}$</p>\n"
                  },
                  {
                    "identifier": "C",
                    "content": "<p>$1.0 \\times 10^{10}$</p>\n"
                  },
                  {
                    "identifier": "D",
                    "content": "<p>$2.0 \\times 10^{11}$</p>"
                  }
                ],
                "explanation": "<p>यंग मापांक (Y) को प्रत्यास्थता सीमा के भीतर तनन प्रतिबल और तनन विकृति के अनुपात के रूप में परिभाषित किया जाता है।</p>\n<p>प्रतिबल ( $\\sigma$ ) प्रति एकांक अनुप्रस्थ-काट क्षेत्रफल (A) पर लगने वाला बल (W) है।</p>\n<p>$$ \\sigma=\\frac{W}{A} $$</p>\n<p>विकृति $(\\epsilon)$ प्रति एकांक मूल लंबाई $(\\mathrm{L})$ में होने वाला विस्तार $(\\Delta \\mathrm{l})$ है।</p>\n<p>$$ \\epsilon=\\frac{\\Delta \\mathrm{l}}{\\mathrm{~L}} $$</p>\n<p>इस प्रकार, यंग मापांक है :</p>\n<p>$$ Y=\\frac{\\sigma}{\\epsilon}=\\frac{W / A}{\\Delta l / L} $$</p>\n<p>$$ \\mathrm{Y}=\\frac{\\mathrm{WL}}{\\mathrm{~A} \\Delta \\mathrm{l}} $$</p>\n<p>मूल लंबाई $\\mathrm{L}=1 \\mathrm{~m}$ है</p>\n<p>अनुप्रस्थ-काट क्षेत्रफल $\\mathrm{A}=10^{-5} \\mathrm{~m}^2$ है</p>\n<p>ग्राफ से, हमें W और $\\Delta \\mathrm{l}$ के मानों के एक युग्म की आवश्यकता है।</p>\n<p>माना $\\mathrm{W}=20 \\mathrm{~N}$ और इसके संगत विस्तार $\\Delta \\mathrm{l}=2 \\times 10^{-4} \\mathrm{~m}$ है।</p>\n<p><img alt=\"JEE Main 2026 (Online) 6th April Evening Shift Physics - Mechanical Properties of Solids Question 18 Hindi Explanation\" src=\"https://app-content.cdn.examgoal.net/fly/@width/image/6y3zli1mo46emgl/ae48dd57-70c0-4594-b9bc-35b58c478776/c8be4650-3b0e-11f1-89dc-0d4686aaa9a3/file-6y3zli1mo46emgm.png?format=png\" data-orsrc=\"https://app-content.cdn.examgoal.net/image/6y3zli1mo46emgl/ae48dd57-70c0-4594-b9bc-35b58c478776/c8be4650-3b0e-11f1-89dc-0d4686aaa9a3/file-6y3zli1mo46emgm.png\" loading=\"lazy\" style=\"max-width:100%;height:auto;display:block;margin:0 auto;max-height:40vh;vertical-align:baseline\"></p>\n<p>यंग मापांक के व्यंजक में मानों को रखने पर;</p>\n<p>$$ Y=\\frac{20 \\times 1}{10^{-5} \\times\\left(2 \\times 10^{-4}\\right)} $$</p>\n<p>$$\\Rightarrow $$ $Y=\\frac{20}{2 \\times 10^{-9}}$</p>\n<p>$$\\Rightarrow $$ $Y=10 \\times 10^9$</p>\n<p>$$ \\mathrm{Y}=1.0 \\times 10^{10} \\mathrm{~N} / \\mathrm{m}^2 $$</p>\n<p>इसलिए, तार का यंग मापांक $1.0 \\times 10^{10} \\mathrm{~N} / \\mathrm{m}^2$ है। अतः सही विकल्प (C) है।</p>"
              }
            },
            "section": [
              "chapter",
              "paper"
            ],
            "subject": "physics",
            "timeAllotted": 144000,
            "topic": "youngs-modulus-and-elongation-of-wires",
            "type": "mcq",
            "year": 2026,
            "isOutOfSyllabus": false,
            "isBonus": false,
            "yearKey": "jee-main-2026-online-6th-april-evening-shift",
            "bookmark": {
              "en": {
                "title": "JEE Main 2026 (Online) 6th April Evening Shift",
                "subTitle": "Elasticity • Physics",
                "excerpt": "Figure represents the extension $(\\Delta l)$ of a wire of length 1 meter, suspended from the ceiling of the room at one end with a load $W$ connected to the other end. If the cross-sectional area of the wire is $10^{-5} \\mathrm{~m}^2$ then ..."
              },
              "hi": {
                "title": "JEE Main 2026 (Online) 6th April Evening Shift",
                "subTitle": "Elasticity • Physics",
                "excerpt": "चित्र में 1 मीटर लम्बाई के एक तार का विस्तार $(\\Delta l)$ दर्शाया गया है, जिसका एक सिरा कमरे की छत से निलंबित है और दूसरे पर $W$ लोड (उद्भार) योजित है। यदि तार की अनुप्रस्थ काट का क्षेत्रफल $10^{-5} \\mathrm{~m}^2$ है, तो तार का यंग गुणांक $..."
              }
            },
            "questionId": "mnsik8ay",
            "from": "pq"
          },
          {
            "question_id": "mnsik8a8",
            "chapter": "center-of-mass",
            "chapterGroup": "mechanics",
            "country": "in",
            "difficulty": "medium",
            "exam": "jee-main",
            "examGroup": "jee",
            "languages": [
              "en",
              "hi"
            ],
            "marks": 4,
            "negMarks": 1,
            "paperId": "jee-main-2026-online-6th-april-evening-shift",
            "paperTitle": "JEE Main 2026 (Online) 6th April Evening Shift",
            "permalink": "ptwo-identical-bodies-a-and-b-of-equal-masses-have-initial-jee-main-physics-units-and-measurements-eq4z1iuhfjzjjjrc",
            "question": {
              "en": {
                "comprehension": null,
                "direction": null,
                "content": "<p>Two identical bodies A and B of equal masses have initial velocities $\\overrightarrow{v_1}=4 \\hat{i} \\mathrm{~m} / \\mathrm{s}$ and $\\overrightarrow{v_2}=4 \\hat{j} \\mathrm{~m} / \\mathrm{s}$ respectively. The body A has acceleration $\\overrightarrow{a_1}=6 \\hat{i}+6 \\hat{j} \\mathrm{~m} / \\mathrm{s}^2$ while the acceleration of the other body B is zero. The centre of mass of the two bodies moves in $\\_\\_\\_\\_$ path.</p>\n",
                "options": [
                  {
                    "identifier": "A",
                    "content": "<p>circular</p>\n"
                  },
                  {
                    "identifier": "B",
                    "content": "<p>parabolic</p>\n"
                  },
                  {
                    "identifier": "C",
                    "content": "<p>straight line</p>\n"
                  },
                  {
                    "identifier": "D",
                    "content": "<p>elliptical</p>"
                  }
                ],
                "explanation": "<p>For two bodies of equal mass $\\left(\\mathrm{m}_1=\\mathrm{m}_2=\\mathrm{m}\\right)$, the velocity of the COM is:</p>\n<p>$$ \\overrightarrow{\\mathrm{v}}_{\\mathrm{cm}}=\\frac{\\mathrm{m} \\overrightarrow{\\mathrm{v}}_1+\\mathrm{m} \\overrightarrow{\\mathrm{v}}_2}{\\mathrm{~m}+\\mathrm{m}}=\\frac{\\overrightarrow{\\mathrm{v}}_1+\\overrightarrow{\\mathrm{v}}_2}{2} $$</p>\n<p>The velocity of body $A$ is $\\vec{v}_1=4 \\hat{i}$ and that of body $B$ it is $\\vec{v}_2=4 \\hat{j}$ :</p>\n<p>So,</p>\n<p>$$ \\overrightarrow{\\mathrm{v}}_{\\mathrm{cm}}=\\frac{4 \\hat{\\imath}+4 \\hat{\\jmath}}{2}=(2 \\hat{\\imath}+2 \\hat{\\jmath}) \\mathrm{m} / \\mathrm{s} $$</p>\n<p>Similarly, for equal masses the acceleration of center of mass is,</p>\n<p>$$ \\overrightarrow{\\mathrm{a}}_{\\mathrm{cm}}=\\frac{\\overrightarrow{\\mathrm{a}}_1+\\overrightarrow{\\mathrm{a}}_2}{2} $$</p>\n<p>The acceleration of body A is $\\overrightarrow{\\mathrm{a}}_1=6 \\hat{i}+6 \\hat{\\mathrm{j}}$ and that of body B is $\\overrightarrow{\\mathrm{a}}_2=0$ :</p>\n<p>$$ \\overrightarrow{\\mathrm{a}}_{\\mathrm{cm}}=\\frac{(6 \\hat{\\imath}+6 \\hat{\\jmath})+0}{2}=(3 \\hat{\\imath}+3 \\hat{\\jmath}) \\mathrm{m} / \\mathrm{s}^2 $$</p>\n<p>A particle moves in a straight line if its acceleration vector is parallel (or anti-parallel) to its velocity vector. If they are not parallel, the path is generally a parabola (under constant acceleration).</p>\n<p>Direction of velocity of centre of mass is,</p>\n<p>$$ \\tan \\theta_{\\mathrm{v}}=\\frac{\\mathrm{v}_{\\mathrm{y}}}{\\mathrm{v}_{\\mathrm{x}}}=\\frac{2}{2}=1 \\Rightarrow \\theta_{\\mathrm{v}}=\\tan ^{-1}(1)=\\frac{\\pi}{4} \\mathrm{rad} $$</p>\n<p>Direction of acceleration of centre of mass is,</p>\n<p>$$ \\tan \\theta_{\\mathrm{a}}=\\frac{\\mathrm{a}_{\\mathrm{y}}}{\\mathrm{a}_{\\mathrm{x}}}=\\frac{3}{3}=1 \\Rightarrow \\theta_{\\mathrm{a}}=\\tan ^{-1}(1)=\\frac{\\pi}{4} \\mathrm{rad} $$</p>\n<p>Since both vectors have the same direction (they both make an angle of $45^{\\circ}$ with the positive x -axis), the acceleration is acting exactly along the line of motion.</p>\n<p>Because $\\overrightarrow{\\mathrm{a}}_{\\mathrm{cm}}$ is parallel to $\\overrightarrow{\\mathrm{v}}_{\\mathrm{cm}}$, the center of mass moves in a straight line. Hence, the correct option is (C).</p>"
              },
              "hi": {
                "direction": null,
                "comprehension": null,
                "content": "<p>बराबर द्रव्यमान के दो सर्वसम पिंडों A तथा B के प्रारम्भिक वेग क्रमशः $\\overrightarrow{v_1}=4 \\hat{i} \\mathrm{~m} / \\mathrm{s}$ तथा $\\overrightarrow{v_2}=4 \\hat{j} \\mathrm{~m} / \\mathrm{s}$ हैं। पिंड A का त्वरण $\\overrightarrow{a_1}=6 \\hat{i}+6 \\hat{j} \\mathrm{~m} / \\mathrm{s}^2$ है, जबकि दूसरे पिंड B का त्वरण शून्य है। इन दोनों वस्तुओं का द्रव्यमान केंद्र $\\_\\_\\_\\_$ पथ पर गति करता है।</p>\n\n\n\n",
                "options": [
                  {
                    "identifier": "A",
                    "content": "<p>वृत्ताकार</p>"
                  },
                  {
                    "identifier": "B",
                    "content": "<p>परवलयी</p>"
                  },
                  {
                    "identifier": "C",
                    "content": "<p>सरल रेखीय</p>"
                  },
                  {
                    "identifier": "D",
                    "content": "<p>दीर्घवृत्ताकार</p>"
                  }
                ],
                "explanation": "<p>समान द्रव्यमान $\\left(\\mathrm{m}_1=\\mathrm{m}_2=\\mathrm{m}\\right)$ वाले दो पिंडों के लिए, द्रव्यमान केंद्र (COM) का वेग है:</p>\n<p>$$ \\overrightarrow{\\mathrm{v}}_{\\mathrm{cm}}=\\frac{\\mathrm{m} \\overrightarrow{\\mathrm{v}}_1+\\mathrm{m} \\overrightarrow{\\mathrm{v}}_2}{\\mathrm{~m}+\\mathrm{m}}=\\frac{\\overrightarrow{\\mathrm{v}}_1+\\overrightarrow{\\mathrm{v}}_2}{2} $$</p>\n<p>पिंड $A$ का वेग $\\vec{v}_1=4 \\hat{i}$ है और पिंड $B$ का वेग $\\vec{v}_2=4 \\hat{j}$ है:</p>\n<p>इसलिए,</p>\n<p>$$ \\overrightarrow{\\mathrm{v}}_{\\mathrm{cm}}=\\frac{4 \\hat{\\imath}+4 \\hat{\\jmath}}{2}=(2 \\hat{\\imath}+2 \\hat{\\jmath}) \\mathrm{m} / \\mathrm{s} $$</p>\n<p>इसी प्रकार, समान द्रव्यमानों के लिए द्रव्यमान केंद्र का त्वरण है,</p>\n<p>$$ \\overrightarrow{\\mathrm{a}}_{\\mathrm{cm}}=\\frac{\\overrightarrow{\\mathrm{a}}_1+\\overrightarrow{\\mathrm{a}}_2}{2} $$</p>\n<p>पिंड A का त्वरण $\\overrightarrow{\\mathrm{a}}_1=6 \\hat{i}+6 \\hat{\\mathrm{j}}$ है और पिंड B का त्वरण $\\overrightarrow{\\mathrm{a}}_2=0$ है:</p>\n<p>$$ \\overrightarrow{\\mathrm{a}}_{\\mathrm{cm}}=\\frac{(6 \\hat{\\imath}+6 \\hat{\\jmath})+0}{2}=(3 \\hat{\\imath}+3 \\hat{\\jmath}) \\mathrm{m} / \\mathrm{s}^2 $$</p>\n<p>कोई कण एक सरल रेखा में गति करता है यदि उसका त्वरण सदिश उसके वेग सदिश के समांतर (या प्रति-समांतर) हो। यदि वे समांतर नहीं हैं, तो पथ सामान्यतः एक परवलय होता है (नियत त्वरण के अधीन)।</p>\n<p>द्रव्यमान केंद्र के वेग की दिशा है,</p>\n<p>$$ \\tan \\theta_{\\mathrm{v}}=\\frac{\\mathrm{v}_{\\mathrm{y}}}{\\mathrm{v}_{\\mathrm{x}}}=\\frac{2}{2}=1 \\Rightarrow \\theta_{\\mathrm{v}}=\\tan ^{-1}(1)=\\frac{\\pi}{4} \\mathrm{rad} $$</p>\n<p>द्रव्यमान केंद्र के त्वरण की दिशा है,</p>\n<p>$$ \\tan \\theta_{\\mathrm{a}}=\\frac{\\mathrm{a}_{\\mathrm{y}}}{\\mathrm{a}_{\\mathrm{x}}}=\\frac{3}{3}=1 \\Rightarrow \\theta_{\\mathrm{a}}=\\tan ^{-1}(1)=\\frac{\\pi}{4} \\mathrm{rad} $$</p>\n<p>चूँकि दोनों सदिशों की दिशा समान है (वे दोनों धनात्मक x-अक्ष के साथ $45^{\\circ}$ का कोण बनाते हैं), त्वरण ठीक गति की रेखा के अनुदिश कार्य कर रहा है।</p>\n<p>क्योंकि $\\overrightarrow{\\mathrm{a}}_{\\mathrm{cm}}$, $\\overrightarrow{\\mathrm{v}}_{\\mathrm{cm}}$ के समांतर है, इसलिए द्रव्यमान केंद्र एक सरल रेखा में गति करता है। अतः, सही विकल्प (C) है।</p>"
              }
            },
            "section": [
              "chapter",
              "paper"
            ],
            "subject": "physics",
            "timeAllotted": 144000,
            "topic": "motion-of-center-of-mass",
            "type": "mcq",
            "year": 2026,
            "isOutOfSyllabus": false,
            "isBonus": false,
            "tags": [],
            "yearKey": "jee-main-2026-online-6th-april-evening-shift",
            "bookmark": {
              "en": {
                "title": "JEE Main 2026 (Online) 6th April Evening Shift",
                "subTitle": "Center of Mass • Physics",
                "excerpt": "Two identical bodies A and B of equal masses have initial velocities $\\overrightarrow{v_1}=4 \\hat{i} \\mathrm{~m} / \\mathrm{s}$ and $\\overrightarrow{v_2}=4 \\hat{j} \\mathrm{~m} / \\mathrm{s}$ respectively. The body A has acceleration $\\overrig..."
              },
              "hi": {
                "title": "JEE Main 2026 (Online) 6th April Evening Shift",
                "subTitle": "Center of Mass • Physics",
                "excerpt": "बराबर द्रव्यमान के दो सर्वसम पिंडों A तथा B के प्रारम्भिक वेग क्रमशः $\\overrightarrow{v_1}=4 \\hat{i} \\mathrm{~m} / \\mathrm{s}$ तथा $\\overrightarrow{v_2}=4 \\hat{j} \\mathrm{~m} / \\mathrm{s}$ हैं। पिंड A का त्वरण $\\overrightarrow{a_1}=6 \\hat{i..."
              }
            },
            "questionId": "mnsik8a8",
            "from": "pq"
          },
          {
            "question_id": "mnsik89i",
            "chapter": "electromagnetic-waves",
            "chapterGroup": "electricity",
            "country": "in",
            "difficulty": "medium",
            "exam": "jee-main",
            "examGroup": "jee",
            "languages": [
              "en",
              "hi"
            ],
            "marks": 4,
            "negMarks": 1,
            "paperId": "jee-main-2026-online-6th-april-evening-shift",
            "paperTitle": "JEE Main 2026 (Online) 6th April Evening Shift",
            "permalink": "pfor-an-electromagnetic-wave-propagating-through-vacuum--jee-main-physics-units-and-measurements-szjztqvzfkr2vvgv",
            "question": {
              "en": {
                "comprehension": null,
                "direction": null,
                "content": "<p>For an electromagnetic wave propagating through vacuum, $\\vec{k}, \\vec{E}$ and $\\omega$ represent propagation vector, electric field and angular frequency, respectively. The magnetic field associated with this wave is represented by:</p>\n",
                "options": [
                  {
                    "identifier": "A",
                    "content": "<p>$\\frac{\\vec{E} \\times \\vec{k}}{\\omega}$</p>\n"
                  },
                  {
                    "identifier": "B",
                    "content": "<p>$\\frac{\\vec{k} \\times \\vec{E}}{\\omega}$</p>\n"
                  },
                  {
                    "identifier": "C",
                    "content": "<p>$\\omega(\\vec{E} \\times \\vec{k})$</p>\n"
                  },
                  {
                    "identifier": "D",
                    "content": "<p>$\\omega(\\vec{k} \\times \\vec{E})$</p>"
                  }
                ],
                "explanation": "<p>In an electromagnetic wave, the electric field $\\vec{E}$, magnetic field $\\vec{B}$, and the propagation direction $\\vec{k}$ are mutually perpendicular to each other. The wave travels in the direction of the cross product $\\overrightarrow{\\mathrm{E}} \\times \\overrightarrow{\\mathrm{B}}$.</p>\n<p>Also the magnetic field vector is in the direction of $\\widehat{\\mathrm{k}} \\times \\widehat{\\mathrm{E}}$</p>\n<p>The magnitude of magnetic field is given as $\\mathrm{B}=\\frac{\\mathrm{E}}{\\mathrm{c}}$, where c is the speed of light.</p>\n<p>Maxwell's equation (Faraday's Law) in differential form is :</p>\n<p>$$ \\nabla \\times \\overrightarrow{\\mathrm{E}}=-\\frac{\\partial \\overrightarrow{\\mathrm{B}}}{\\partial \\mathrm{t}} $$</p>\n<p>For a plane monochromatic wave, the fields can be represented asb :</p>\n<p>$$ \\overrightarrow{\\mathrm{E}}=\\overrightarrow{\\mathrm{E}}_0 \\mathrm{e}^{\\mathrm{i}(\\overrightarrow{\\mathrm{k}} \\cdot \\overrightarrow{\\mathrm{r}}-\\omega \\mathrm{t})} $$</p>\n<p>$$ \\overrightarrow{\\mathrm{B}}=\\overrightarrow{\\mathrm{B}}_0 \\mathrm{e}^{\\mathrm{i}(\\overrightarrow{\\mathrm{k}} \\cdot \\overrightarrow{\\mathrm{r}}-\\omega \\mathrm{t})} $$</p>\n<p>Applying the curl operator ( $\\nabla \\times$ ) to the electric field expression :</p>\n<p>$$ \\nabla \\times \\overrightarrow{\\mathrm{E}}=\\mathrm{i} \\overrightarrow{\\mathrm{k}} \\times \\overrightarrow{\\mathrm{E}} $$</p>\n<p>Applying the time derivative to the magnetic field expression :</p>\n<p>$$ \\frac{\\partial \\overrightarrow{\\mathrm{B}}}{\\partial \\mathrm{t}}=-\\mathrm{i} \\omega \\overrightarrow{\\mathrm{~B}} $$</p>\n<p>Substituting into Faraday's Law :</p>\n<p>$$ \\mathrm{i} \\overrightarrow{\\mathrm{k}} \\times \\overrightarrow{\\mathrm{E}}=-(-\\mathrm{i} \\omega \\overrightarrow{\\mathrm{~B}}) $$</p>\n<p>$$\\Rightarrow $$ $\\mathrm{i} \\overrightarrow{\\mathrm{k}} \\times \\overrightarrow{\\mathrm{E}}=\\mathrm{i} \\omega \\overrightarrow{\\mathrm{B}}$</p>\n<p>$$\\Rightarrow $$ $$ \\overrightarrow{\\mathrm{B}}=\\frac{\\overrightarrow{\\mathrm{k}} \\times \\overrightarrow{\\mathrm{E}}}{\\omega} $$</p>\n<p>Therefore, the correct option is (B)</p>"
              },
              "hi": {
                "direction": null,
                "comprehension": null,
                "content": "<p>निर्वात् से होकर संचरण कर रही एक वैद्युत-चुम्बकीय तरंग के लिए $\\vec{k}, \\vec{E}$ तथा $\\omega$ क्रमशः संचरण सदिश, वैद्युत क्षेत्र तथा कोणीय आवृत्ति को निरूपित करते हैं। इस तरंग से सम्बद्ध चुम्बकीय क्षेत्र को निम्नवत् निरूपित किया जाता है :</p>\n",
                "options": [
                  {
                    "identifier": "A",
                    "content": "<p>$\\frac{\\vec{E} \\times \\vec{k}}{\\omega}$</p>\n\n"
                  },
                  {
                    "identifier": "B",
                    "content": "<p>$\\frac{\\vec{k} \\times \\vec{E}}{\\omega}$</p>\n"
                  },
                  {
                    "identifier": "C",
                    "content": "<p>$\\omega(\\vec{E} \\times \\vec{k})$</p>"
                  },
                  {
                    "identifier": "D",
                    "content": "<p>$\\omega(\\vec{k} \\times \\vec{E})$</p>"
                  }
                ],
                "explanation": "<p>एक विद्युत चुम्बकीय तरंग में, विद्युत क्षेत्र $\\vec{E}$, चुम्बकीय क्षेत्र $\\vec{B}$, और संचरण की दिशा $\\vec{k}$ परस्पर एक-दूसरे के लंबवत होते हैं। तरंग सदिश गुणनफल $\\overrightarrow{\\mathrm{E}} \\times \\overrightarrow{\\mathrm{B}}$ की दिशा में गमन करती है।</p>\n<p>साथ ही चुम्बकीय क्षेत्र सदिश $\\widehat{\\mathrm{k}} \\times \\widehat{\\mathrm{E}}$ की दिशा में होता है।</p>\n<p>चुम्बकीय क्षेत्र का परिमाण $\\mathrm{B}=\\frac{\\mathrm{E}}{\\mathrm{c}}$ द्वारा दिया जाता है, जहाँ c प्रकाश की चाल है।</p>\n<p>अवकल रूप में मैक्सवेल का समीकरण (फैराडे का नियम) है :</p>\n<p>$$ \\nabla \\times \\overrightarrow{\\mathrm{E}}=-\\frac{\\partial \\overrightarrow{\\mathrm{B}}}{\\partial \\mathrm{t}} $$</p>\n<p>एक समतल एकवर्णी तरंग के लिए, क्षेत्रों को इस प्रकार दर्शाया जा सकता है :</p>\n<p>$$ \\overrightarrow{\\mathrm{E}}=\\overrightarrow{\\mathrm{E}}_0 \\mathrm{e}^{\\mathrm{i}(\\overrightarrow{\\mathrm{k}} \\cdot \\overrightarrow{\\mathrm{r}}-\\omega \\mathrm{t})} $$</p>\n<p>$$ \\overrightarrow{\\mathrm{B}}=\\overrightarrow{\\mathrm{B}}_0 \\mathrm{e}^{\\mathrm{i}(\\overrightarrow{\\mathrm{k}} \\cdot \\overrightarrow{\\mathrm{r}}-\\omega \\mathrm{t})} $$</p>\n<p>विद्युत क्षेत्र के व्यंजक पर कर्ल संकारक (curl operator) ( $\\nabla \\times$ ) लागू करने पर :</p>\n<p>$$ \\nabla \\times \\overrightarrow{\\mathrm{E}}=\\mathrm{i} \\overrightarrow{\\mathrm{k}} \\times \\overrightarrow{\\mathrm{E}} $$</p>\n<p>चुम्बकीय क्षेत्र के व्यंजक पर समय अवकलज (time derivative) लागू करने पर :</p>\n<p>$$ \\frac{\\partial \\overrightarrow{\\mathrm{B}}}{\\partial \\mathrm{t}}=-\\mathrm{i} \\omega \\overrightarrow{\\mathrm{~B}} $$</p>\n<p>फैराडे के नियम में प्रतिस्थापित करने पर :</p>\n<p>$$ \\mathrm{i} \\overrightarrow{\\mathrm{k}} \\times \\overrightarrow{\\mathrm{E}}=-(-\\mathrm{i} \\omega \\overrightarrow{\\mathrm{~B}}) $$</p>\n<p>$$\\Rightarrow $$ $\\mathrm{i} \\overrightarrow{\\mathrm{k}} \\times \\overrightarrow{\\mathrm{E}}=\\mathrm{i} \\omega \\overrightarrow{\\mathrm{B}}$</p>\n<p>$$\\Rightarrow $$ $$ \\overrightarrow{\\mathrm{B}}=\\frac{\\overrightarrow{\\mathrm{k}} \\times \\overrightarrow{\\mathrm{E}}}{\\omega} $$</p>\n<p>इसलिए, सही विकल्प (B) है।</p>"
              }
            },
            "section": [
              "chapter",
              "paper"
            ],
            "subject": "physics",
            "timeAllotted": 144000,
            "topic": "displacement-current-and-properties-of-em-waves",
            "type": "mcq",
            "year": 2026,
            "isOutOfSyllabus": false,
            "isBonus": false,
            "tags": [],
            "yearKey": "jee-main-2026-online-6th-april-evening-shift",
            "bookmark": {
              "en": {
                "title": "JEE Main 2026 (Online) 6th April Evening Shift",
                "subTitle": "Electromagnetic Waves • Physics",
                "excerpt": "For an electromagnetic wave propagating through vacuum, $\\vec{k}, \\vec{E}$ and $\\omega$ represent propagation vector, electric field and angular frequency, respectively. The magnetic field associated with this wave is represented by:\n"
              },
              "hi": {
                "title": "JEE Main 2026 (Online) 6th April Evening Shift",
                "subTitle": "Electromagnetic Waves • Physics",
                "excerpt": "निर्वात् से होकर संचरण कर रही एक वैद्युत-चुम्बकीय तरंग के लिए $\\vec{k}, \\vec{E}$ तथा $\\omega$ क्रमशः संचरण सदिश, वैद्युत क्षेत्र तथा कोणीय आवृत्ति को निरूपित करते हैं। इस तरंग से सम्बद्ध चुम्बकीय क्षेत्र को निम्नवत् निरूपित किया जाता है :\n"
              }
            },
            "questionId": "mnsik89i",
            "from": "pq"
          },
          {
            "question_id": "mnsik88c",
            "chapter": "thermodynamics",
            "chapterGroup": "mechanics",
            "country": "in",
            "difficulty": "medium",
            "exam": "jee-main",
            "examGroup": "jee",
            "languages": [
              "en",
              "hi"
            ],
            "marks": 4,
            "negMarks": 1,
            "paperId": "jee-main-2026-online-6th-april-evening-shift",
            "paperTitle": "JEE Main 2026 (Online) 6th April Evening Shift",
            "permalink": "pa-cylinder-with-adiabatic-walls-is-closed-at-both-ends-an-jee-main-physics-units-and-measurements-60w6lum5xqofjhp2",
            "question": {
              "en": {
                "comprehension": null,
                "direction": null,
                "content": "<p>A cylinder with adiabatic walls is closed at both ends and is divided into two compartments by a frictionless adiabatic piston. Ideal gas is filled in both (left and right) the compartments at same $P, V, T$. Heating is started from left side until pressure changes to $27 \\mathrm{P} / 8$. If initial volume of each compartment was 9 litres then the final volume in right-hand side compartment is $\\_\\_\\_\\_$ litres. (for this ideal gas $\\mathrm{C}_{\\mathrm{P}} / \\mathrm{C}_{\\mathrm{V}}=1.5$ )</p>\n",
                "options": [
                  {
                    "identifier": "A",
                    "content": "<p>3</p>\n"
                  },
                  {
                    "identifier": "B",
                    "content": "<p>4</p>\n"
                  },
                  {
                    "identifier": "C",
                    "content": "<p>14</p>\n"
                  },
                  {
                    "identifier": "D",
                    "content": "<p>9</p>"
                  }
                ],
                "explanation": "<p>In left compartment heat is added. The gas expands, increasing its pressure and volume.</p>\n<p>In right compartment heat is not added because the wall is adiabatic, but the piston moves toward it because the pressure on the left increases. Since the walls and the piston are adiabatic, the gas in the right compartment undergoes an adiabatic compression.</p>\n<p>The piston stops moving when the pressure in both compartments is equal. Therefore, the final pressure in the right compartment $\\left(\\mathrm{P}_{\\mathrm{R}}\\right)$ will also be $\\frac{27 \\mathrm{P}}{8}$.</p>\n<p><img alt=\"JEE Main 2026 (Online) 6th April Evening Shift Physics - Thermodynamics Question 18 English Explanation\" src=\"https://app-content.cdn.examgoal.net/fly/@width/image/6y3zli1mo45zcxe/cb072c1a-7678-48e9-91aa-e2a043a1692b/203df120-3b0d-11f1-89dc-0d4686aaa9a3/file-6y3zli1mo45zcxf.png?format=png\" data-orsrc=\"https://app-content.cdn.examgoal.net/image/6y3zli1mo45zcxe/cb072c1a-7678-48e9-91aa-e2a043a1692b/203df120-3b0d-11f1-89dc-0d4686aaa9a3/file-6y3zli1mo45zcxf.png\" loading=\"lazy\" style=\"max-width:100%;height:auto;display:block;margin:0 auto;max-height:40vh;vertical-align:baseline\"></p>\n<p>For an adiabatic process, the relationship between pressure $(\\mathrm{P})$ and volume $(\\mathrm{V})$ is:</p>\n<p>$$ \\mathrm{P} \\mathrm{~V}^\\gamma=\\text { constant } $$</p>\n<p>Where $\\gamma=\\frac{\\mathrm{C}_{\\mathrm{P}}}{\\mathrm{C}_{\\mathrm{V}}}=1.5$.</p>\n<p>$$ P_1 V_1^\\gamma=P_2 V_2^\\gamma $$</p>\n<p>$$\\Rightarrow $$ $$ \\frac{V_2}{V_1}=\\left(\\frac{P_1}{P_2}\\right)^{1 / \\gamma} $$</p>\n<p>The initial pressure in right compartment is $\\mathrm{P}_1=\\mathrm{P}$ and its initial volume is $\\mathrm{V}_1=9$ litres</p>\n<p>The final pressure in right compartment is $\\mathrm{P}_2=\\frac{27 \\mathrm{P}}{8}$</p>\n<p>Substituting these values:</p>\n<p>$$ \\frac{V_{\\text {final }}}{9}=\\left(\\frac{P}{27 P / 8}\\right)^{1 / 1.5} $$</p>\n<p>$$\\Rightarrow $$ $\\frac{\\mathrm{V}_{\\text {final }}}{9}=\\left(\\frac{8}{27}\\right)^{2 / 3}$</p>\n<p>$$\\Rightarrow $$ $\\frac{V_{\\text {final }}}{9}=\\frac{4}{9}$</p>\n<p>$$\\Rightarrow $$ $$ V_{\\text {final }}=4 \\text { litres } $$</p>\n<p>Therefore, the final volume in the right-hand side compartment is 4 litres. \n<br><br>Hence, the correct option is (B).</p>"
              },
              "hi": {
                "direction": null,
                "comprehension": null,
                "content": "<p>रुद्धोष्म दीवारों के साथ एक बेलन दोनों सिरों पर बंद है और एक घर्षणरहित रुद्धोष्म पिस्टन द्वारा दो प्रकोष्ठों में विभाजित है। समान, $P, V, T$ पर एक आदर्श गैस दोनों प्रकोष्ठों (बाएँ तथा दाएँ) में भरी है। बाईं ओर से तब तक ऊष्मा दी जाती है, जब तक कि दाब $27 \\mathrm{P} / 8$ नहीं हो जाता है। यदि प्रत्येक प्रकोष्ठ का प्रारम्भिक आयतन 9 लीटर था तो दाईं-ओर के प्रकोष्ठ में अंतिम आयतन $\\_\\_\\_\\_$ लीटर है। (इस आदर्श गैस के लिए $\\mathrm{C}_{\\mathrm{p}} / \\mathrm{C}_{\\mathrm{V}}=1.5$ )</p>",
                "options": [
                  {
                    "identifier": "A",
                    "content": "<p>3</p>\n"
                  },
                  {
                    "identifier": "B",
                    "content": "<p>4</p>\n"
                  },
                  {
                    "identifier": "C",
                    "content": "<p>14</p>\n"
                  },
                  {
                    "identifier": "D",
                    "content": "<p>9</p>"
                  }
                ],
                "explanation": "<p>बाएँ कक्ष में ऊष्मा दी जाती है। गैस का प्रसार होता है, जिससे इसका दाब और आयतन बढ़ता है।</p>\n<p>दाएँ कक्ष में ऊष्मा नहीं दी जाती है क्योंकि दीवार रुद्धोष्म (adiabatic) है, लेकिन बाईं ओर दाब बढ़ने के कारण पिस्टन इसकी ओर बढ़ता है। चूँकि दीवारें और पिस्टन रुद्धोष्म हैं, इसलिए दाएँ कक्ष में गैस का रुद्धोष्म संपीड़न (adiabatic compression) होता है।</p>\n<p>पिस्टन तब रुक जाता है जब दोनों कक्षों में दाब समान हो जाता है। अतः दाएँ कक्ष में अंतिम दाब $\\left(\\mathrm{P}_{\\mathrm{R}}\\right)$ भी $\\frac{27 \\mathrm{P}}{8}$ होगा।</p>\n<p><img alt=\"JEE Main 2026 (Online) 6th April Evening Shift Physics - Thermodynamics Question 18 Hindi Explanation\" src=\"https://app-content.cdn.examgoal.net/fly/@width/image/6y3zli1mo45zcxe/cb072c1a-7678-48e9-91aa-e2a043a1692b/203df120-3b0d-11f1-89dc-0d4686aaa9a3/file-6y3zli1mo45zcxf.png?format=png\" data-orsrc=\"https://app-content.cdn.examgoal.net/image/6y3zli1mo45zcxe/cb072c1a-7678-48e9-91aa-e2a043a1692b/203df120-3b0d-11f1-89dc-0d4686aaa9a3/file-6y3zli1mo45zcxf.png\" loading=\"lazy\" style=\"max-width:100%;height:auto;display:block;margin:0 auto;max-height:40vh;vertical-align:baseline\"></p>\n<p>एक रुद्धोष्म प्रक्रम के लिए, दाब $(\\mathrm{P})$ और आयतन $(\\mathrm{V})$ के बीच का संबंध है:</p>\n<p>$$ \\mathrm{P} \\mathrm{~V}^\\gamma=\\text { नियतांक } $$</p>\n<p>जहाँ $\\gamma=\\frac{\\mathrm{C}_{\\mathrm{P}}}{\\mathrm{C}_{\\mathrm{V}}}=1.5$ है।</p>\n<p>$$ P_1 V_1^\\gamma=P_2 V_2^\\gamma $$</p>\n<p>$$\\Rightarrow $$ $$ \\frac{V_2}{V_1}=\\left(\\frac{P_1}{P_2}\\right)^{1 / \\gamma} $$</p>\n<p>दाएँ कक्ष में प्रारंभिक दाब $\\mathrm{P}_1=\\mathrm{P}$ है और इसका प्रारंभिक आयतन $\\mathrm{V}_1=9$ लीटर है।</p>\n<p>दाएँ कक्ष में अंतिम दाब $\\mathrm{P}_2=\\frac{27 \\mathrm{P}}{8}$ है।</p>\n<p>इन मानों को प्रतिस्थापित करने पर:</p>\n<p>$$ \\frac{V_{\\text {final }}}{9}=\\left(\\frac{P}{27 P / 8}\\right)^{1 / 1.5} $$</p>\n<p>$$\\Rightarrow $$ $\\frac{\\mathrm{V}_{\\text {final }}}{9}=\\left(\\frac{8}{27}\\right)^{2 / 3}$</p>\n<p>$$\\Rightarrow $$ $\\frac{V_{\\text {final }}}{9}=\\frac{4}{9}$</p>\n<p>$$\\Rightarrow $$ $$ V_{\\text {final }}=4 \\text { लीटर } $$</p>\n<p>इसलिए, दाईं ओर के कक्ष में अंतिम आयतन 4 लीटर है। <br><br>अतः सही विकल्प (B) है।</p>"
              }
            },
            "section": [
              "chapter",
              "paper"
            ],
            "subject": "physics",
            "timeAllotted": 144000,
            "topic": "isothermal-and-adiabatic-processes",
            "type": "mcq",
            "year": 2026,
            "isOutOfSyllabus": false,
            "isBonus": false,
            "yearKey": "jee-main-2026-online-6th-april-evening-shift",
            "bookmark": {
              "en": {
                "title": "JEE Main 2026 (Online) 6th April Evening Shift",
                "subTitle": "Thermodynamics • Physics",
                "excerpt": "A cylinder with adiabatic walls is closed at both ends and is divided into two compartments by a frictionless adiabatic piston. Ideal gas is filled in both (left and right) the compartments at same $P, V, T$. Heating is started from left si..."
              },
              "hi": {
                "title": "JEE Main 2026 (Online) 6th April Evening Shift",
                "subTitle": "Thermodynamics • Physics",
                "excerpt": "रुद्धोष्म दीवारों के साथ एक बेलन दोनों सिरों पर बंद है और एक घर्षणरहित रुद्धोष्म पिस्टन द्वारा दो प्रकोष्ठों में विभाजित है। समान, $P, V, T$ पर एक आदर्श गैस दोनों प्रकोष्ठों (बाएँ तथा दाएँ) में भरी है। बाईं ओर से तब तक ऊष्मा दी जाती है, जब ..."
              }
            },
            "questionId": "mnsik88c",
            "from": "pq"
          },
          {
            "question_id": "mnsik87k",
            "chapter": "work-power-and-energy",
            "chapterGroup": "mechanics",
            "country": "in",
            "difficulty": "easy",
            "exam": "jee-main",
            "examGroup": "jee",
            "languages": [
              "en",
              "hi"
            ],
            "marks": 4,
            "negMarks": 1,
            "paperId": "jee-main-2026-online-6th-april-evening-shift",
            "paperTitle": "JEE Main 2026 (Online) 6th April Evening Shift",
            "permalink": "pa-body-of-mass-1-kg-moves-along-a-straight-line-with-a-ve-jee-main-physics-units-and-measurements-ztrbggn9hpcbcu7f",
            "question": {
              "en": {
                "comprehension": null,
                "direction": null,
                "content": "<p>A body of mass 1 kg moves along a straight line with a velocity $v=2 x^2$. The work done by the body during displacement from $x=0$ to 5 m is $\\_\\_\\_\\_$ J.</p>\n",
                "options": [
                  {
                    "identifier": "A",
                    "content": "<p>0</p>\n"
                  },
                  {
                    "identifier": "B",
                    "content": "<p>250</p>\n"
                  },
                  {
                    "identifier": "C",
                    "content": "<p>1250</p>\n"
                  },
                  {
                    "identifier": "D",
                    "content": "<p>1000</p>"
                  }
                ],
                "explanation": "<p>Work done (W) is defined as the integral of force (F) over a displacement (dx):</p>\n<p>$$ \\mathrm{W}=\\int_{\\mathrm{x}_{\\mathrm{i}}}^{\\mathrm{x}_{\\mathrm{f}}} \\mathrm{Fdx} $$</p>\n<p>From Newton's Second Law, $\\mathrm{F}=\\mathrm{ma}$, and acceleration $\\mathrm{a}=\\frac{\\mathrm{dv}}{\\mathrm{dt}}$.</p>\n<p>Using the chain rule, $\\mathrm{a}=\\frac{\\mathrm{dv}}{\\mathrm{dx}} \\cdot \\frac{\\mathrm{dx}}{\\mathrm{dt}}=\\mathrm{v} \\frac{\\mathrm{dv}}{\\mathrm{dx}}$.</p>\n<p>$$ W=\\int_{x_i}^{x_f}\\left[m\\left(v \\frac{d v}{d x}\\right)\\right] d x $$</p>\n<p>$$\\Rightarrow $$ $W=\\int_{v_i}^{v_f} m v d v=m \\int_{v_i}^{v_f} v d v=m\\left[\\frac{v^2}{2}\\right]_{v_i}^{v_f}$</p>\n<p>$$\\Rightarrow $$ $\\mathrm{W}=\\frac{1}{2} \\mathrm{~m} \\mathrm{v}_{\\mathrm{f}}^2-\\frac{1}{2} \\mathrm{~m} \\mathrm{v}_{\\mathrm{i}}^2$</p>\n<p>$$\\Rightarrow $$ $$ \\mathrm{W}=\\Delta \\mathrm{K} . \\mathrm{E} . $$</p>\n<p>The mass of the body is $\\mathrm{m}=1 \\mathrm{~kg}$</p>\n<p>The velocity of body is given as function of position, $\\mathrm{v}=2 \\mathrm{x}^2$</p>\n<p>Initial position is $\\mathrm{x}_{\\mathrm{i}}=0 \\mathrm{~m}$</p>\n<p>Final position is $\\mathrm{x}_{\\mathrm{f}}=5 \\mathrm{~m}$</p>\n<p>At $\\mathrm{x}_{\\mathrm{i}}=0$ :</p>\n<p>$$ \\mathrm{v}_{\\mathrm{i}}=2(0)^2=0 \\mathrm{~m} / \\mathrm{s} $$</p>\n<p>At $\\mathrm{x}_{\\mathrm{f}}=5$ :</p>\n<p>$$ v_f=2(5)^2=2(25)=50 \\mathrm{~m} / \\mathrm{s} $$</p>\n<p>On substituting these values into the Work-Energy equation :</p>\n<p>$$ \\mathrm{W}=\\frac{1}{2} \\mathrm{~m}\\left(\\mathrm{v}_{\\mathrm{f}}^2-\\mathrm{v}_{\\mathrm{i}}^2\\right) $$</p>\n<p>$$\\Rightarrow $$ $\\mathrm{W}=\\frac{1}{2} \\times 1 \\times\\left(50^2-0^2\\right)$</p>\n<p>$$\\Rightarrow $$ $\\mathrm{W}=\\frac{1}{2} \\times(2500)$</p>\n<p>$$\\Rightarrow $$ $$ \\mathrm{W}=1250 \\mathrm{~J} $$</p>\n<p>Therefore, the work done by the body during displacement from $\\mathrm{x}=0$ to $\\mathrm{x}=5 \\mathrm{~m}$ is 1250 J . </p>\n<p>Hence, the correct option is (C).</p>"
              },
              "hi": {
                "direction": null,
                "comprehension": null,
                "content": "<p>द्रव्यमान 1 kg की एक वस्तु $v=2 x^2$ के एक वेग से एक सरल रेखा के अनुदिश गतिमान है। $x=0$ से 5 m विस्थापन की अवधि में वस्तु द्वारा किया गया कार्य $\\_\\_\\_\\_$ J है।</p>",
                "options": [
                  {
                    "identifier": "A",
                    "content": "<p>0</p>\n"
                  },
                  {
                    "identifier": "B",
                    "content": "<p>250</p>\n"
                  },
                  {
                    "identifier": "C",
                    "content": "<p>1250</p>\n"
                  },
                  {
                    "identifier": "D",
                    "content": "<p>1000</p>"
                  }
                ],
                "explanation": "<p>किए गए कार्य (W) को विस्थापन (dx) के सापेक्ष बल (F) के समाकलन के रूप में परिभाषित किया जाता है:</p>\n<p>$$ \\mathrm{W}=\\int_{\\mathrm{x}_{\\mathrm{i}}}^{\\mathrm{x}_{\\mathrm{f}}} \\mathrm{Fdx} $$</p>\n<p>न्यूटन के गति के दूसरे नियम से, $\\mathrm{F}=\\mathrm{ma}$, और त्वरण $\\mathrm{a}=\\frac{\\mathrm{dv}}{\\mathrm{dt}}$ है।</p>\n<p>शृंखला नियम (chain rule) का उपयोग करने पर, $\\mathrm{a}=\\frac{\\mathrm{dv}}{\\mathrm{dx}} \\cdot \\frac{\\mathrm{dx}}{\\mathrm{dt}}=\\mathrm{v} \\frac{\\mathrm{dv}}{\\mathrm{dx}}$ है।</p>\n<p>$$ W=\\int_{x_i}^{x_f}\\left[m\\left(v \\frac{d v}{d x}\\right)\\right] d x $$</p>\n<p>$$\\Rightarrow $$ $W=\\int_{v_i}^{v_f} m v d v=m \\int_{v_i}^{v_f} v d v=m\\left[\\frac{v^2}{2}\\right]_{v_i}^{v_f}$</p>\n<p>$$\\Rightarrow $$ $\\mathrm{W}=\\frac{1}{2} \\mathrm{~m} \\mathrm{v}_{\\mathrm{f}}^2-\\frac{1}{2} \\mathrm{~m} \\mathrm{v}_{\\mathrm{i}}^2$</p>\n<p>$$\\Rightarrow $$ $$ \\mathrm{W}=\\Delta \\mathrm{K} . \\mathrm{E} . $$</p>\n<p>पिंड का द्रव्यमान $\\mathrm{m}=1 \\mathrm{~kg}$ है</p>\n<p>पिंड का वेग स्थिति के फलन के रूप में दिया गया है, $\\mathrm{v}=2 \\mathrm{x}^2$</p>\n<p>प्रारंभिक स्थिति $\\mathrm{x}_{\\mathrm{i}}=0 \\mathrm{~m}$ है</p>\n<p>अंतिम स्थिति $\\mathrm{x}_{\\mathrm{f}}=5 \\mathrm{~m}$ है</p>\n<p>$\\mathrm{x}_{\\mathrm{i}}=0$ पर:</p>\n<p>$$ \\mathrm{v}_{\\mathrm{i}}=2(0)^2=0 \\mathrm{~m} / \\mathrm{s} $$</p>\n<p>$\\mathrm{x}_{\\mathrm{f}}=5$ पर:</p>\n<p>$$ v_f=2(5)^2=2(25)=50 \\mathrm{~m} / \\mathrm{s} $$</p>\n<p>इन मानों को कार्य-ऊर्जा समीकरण में प्रतिस्थापित करने पर :</p>\n<p>$$ \\mathrm{W}=\\frac{1}{2} \\mathrm{~m}\\left(\\mathrm{v}_{\\mathrm{f}}^2-\\mathrm{v}_{\\mathrm{i}}^2\\right) $$</p>\n<p>$$\\Rightarrow $$ $\\mathrm{W}=\\frac{1}{2} \\times 1 \\times\\left(50^2-0^2\\right)$</p>\n<p>$$\\Rightarrow $$ $\\mathrm{W}=\\frac{1}{2} \\times(2500)$</p>\n<p>$$\\Rightarrow $$ $$ \\mathrm{W}=1250 \\mathrm{~J} $$</p>\n<p>इसलिए, $\\mathrm{x}=0$ से $\\mathrm{x}=5 \\mathrm{~m}$ तक विस्थापन के दौरान पिंड द्वारा किया गया कार्य 1250 J है।</p>\n<p>अतः, सही विकल्प (C) है।</p>"
              }
            },
            "section": [
              "chapter",
              "paper"
            ],
            "subject": "physics",
            "timeAllotted": 144000,
            "topic": "work",
            "type": "mcq",
            "year": 2026,
            "isOutOfSyllabus": false,
            "isBonus": false,
            "tags": [],
            "yearKey": "jee-main-2026-online-6th-april-evening-shift",
            "bookmark": {
              "en": {
                "title": "JEE Main 2026 (Online) 6th April Evening Shift",
                "subTitle": "Work Power and Energy • Physics",
                "excerpt": "A body of mass 1 kg moves along a straight line with a velocity $v=2 x^2$. The work done by the body during displacement from $x=0$ to 5 m is $\\_\\_\\_\\_$ J.\n"
              },
              "hi": {
                "title": "JEE Main 2026 (Online) 6th April Evening Shift",
                "subTitle": "Work Power and Energy • Physics",
                "excerpt": "द्रव्यमान 1 kg की एक वस्तु $v=2 x^2$ के एक वेग से एक सरल रेखा के अनुदिश गतिमान है। $x=0$ से 5 m विस्थापन की अवधि में वस्तु द्वारा किया गया कार्य $\\_\\_\\_\\_$ J है।"
              }
            },
            "questionId": "mnsik87k",
            "from": "pq"
          },
          {
            "question_id": "mnsik86h",
            "chapter": "rotational-motion",
            "chapterGroup": "mechanics",
            "country": "in",
            "difficulty": "hard",
            "exam": "jee-main",
            "examGroup": "jee",
            "languages": [
              "en",
              "hi"
            ],
            "marks": 4,
            "negMarks": 1,
            "paperId": "jee-main-2026-online-6th-april-evening-shift",
            "paperTitle": "JEE Main 2026 (Online) 6th April Evening Shift",
            "permalink": "pa-solid-sphere-a-of-mass-5-m-and-a-spherical-shell-jee-main-physics-units-and-measurements-6hqlgakga4hra4pd",
            "question": {
              "en": {
                "comprehension": null,
                "direction": null,
                "content": "<p>A solid sphere $(A)$ of mass $5 m$ and a spherical shell $(B)$ of mass $m$, both having same radius, are placed on a rough surface. When a force of same magnitude is applied tangentially at the highest points of $A$ and $B$, they start rolling without slipping with an acceleration of $a_A$ and $a_B$, respectively. The ratio of $a_A$ and $a_B$ is $\\_\\_\\_\\_$ .</p>\n",
                "options": [
                  {
                    "identifier": "A",
                    "content": "<p>$$ 5: 21 $$</p>\n"
                  },
                  {
                    "identifier": "B",
                    "content": "<p>$$ 6: 10 $$</p>\n"
                  },
                  {
                    "identifier": "C",
                    "content": "<p>$$ 21: 25 $$</p>\n"
                  },
                  {
                    "identifier": "D",
                    "content": "<p>$$ 1: 5 $$</p>"
                  }
                ],
                "explanation": "<p>For a body of mass $M$, radius $R$ and moment of inertia $I$ pulled by $F$ at its highest point, take the friction $f$ at the contact point along $F$:</p>\n<img alt=\"JEE Main 2026 (Online) 6th April Evening Shift Physics - Rotational Motion Question 16 English Explanation\" src=\"https://app-content.cdn.examgoal.net/fly/@width/image/6y3zli1mo45o46j/adbc9e45-5a9f-4f11-890f-2ffaa5e16770/e795a8a0-3b0b-11f1-89dc-0d4686aaa9a3/file-6y3zli1mo45o46k.png?format=png\" data-orsrc=\"https://app-content.cdn.examgoal.net/image/6y3zli1mo45o46j/adbc9e45-5a9f-4f11-890f-2ffaa5e16770/e795a8a0-3b0b-11f1-89dc-0d4686aaa9a3/file-6y3zli1mo45o46k.png\" loading=\"lazy\" style=\"max-width:100%;height:auto;display:block;margin:0 auto;max-height:40vh;vertical-align:baseline\">\n<p>Translation: $F + f = Ma$</p>\n<p>Rotation about the centre, with $\\alpha = \\dfrac{a}{R}$ for rolling without slipping: $(F - f)R = I\\dfrac{a}{R} \\Rightarrow F - f = \\dfrac{I}{R^2}\\,a$</p>\n<p>Adding the two equations eliminates $f$:</p>\n<p>$$2F = \\left(M + \\dfrac{I}{R^2}\\right)a \\Rightarrow a = \\dfrac{2F}{M + \\dfrac{I}{R^2}}$$</p>\n<p>Solid sphere A: $M = 5m$ and $\\dfrac{I}{R^2} = \\dfrac{2}{5}(5m) = 2m$, so $a_A = \\dfrac{2F}{7m}$.</p>\n<p>Spherical shell B: $M = m$ and $\\dfrac{I}{R^2} = \\dfrac{2}{3}m$, so $a_B = \\dfrac{2F}{\\frac{5}{3}m} = \\dfrac{6F}{5m}$.</p>\n<p>$$\\dfrac{a_A}{a_B} = \\dfrac{2F}{7m}\\times\\dfrac{5m}{6F} = \\dfrac{10}{42} = \\dfrac{5}{21}$$</p>\n<p>Hence, the correct option is (A).</p>"
              },
              "hi": {
                "direction": null,
                "comprehension": null,
                "content": "<p>द्रव्यमान $5 m$ का एक ठोस गोला $(A)$ तथा द्रव्यमान $m$ का एक गोलीय कोश $(B)$, जिनकी त्रिज्याएँ समान हैं, एक रूक्ष सतह पर स्थित हैं। जब समान परिमाणों के बल, $A$ तथा $B$ के उच्चतम बिंदुओं पर स्पर्श रेखीय रूप से आरोपित किये जाते हैं तो वे क्रमशः $a_A$ तथा $a_B$ के त्वरण से बिना फिसले लुढ़कना प्रारम्भ करते हैं। $a_A$ तथा $a_B$ का अनुपात $\\_\\_\\_\\_$ है।</p>\n\n\n",
                "options": [
                  {
                    "identifier": "A",
                    "content": "<p>$5: 21$</p>"
                  },
                  {
                    "identifier": "B",
                    "content": "<p>$6: 10$</p>"
                  },
                  {
                    "identifier": "C",
                    "content": "<p>$21: 25$</p>\n"
                  },
                  {
                    "identifier": "D",
                    "content": "<p>$1: 5$</p>"
                  }
                ],
                "explanation": "<p>द्रव्यमान $M$, त्रिज्या $R$ तथा जड़त्व आघूर्ण $I$ की किसी वस्तु के उच्चतम बिंदु पर बल $F$ आरोपित करने पर, संपर्क बिंदु पर घर्षण बल $f$ को $F$ की दिशा में लीजिए:</p>\n<img alt=\"JEE Main 2026 (Online) 6th April Evening Shift Physics - Rotational Motion Question 16 Hindi Explanation\" src=\"https://app-content.cdn.examgoal.net/fly/@width/image/6y3zli1mo45o46j/adbc9e45-5a9f-4f11-890f-2ffaa5e16770/e795a8a0-3b0b-11f1-89dc-0d4686aaa9a3/file-6y3zli1mo45o46k.png?format=png\" data-orsrc=\"https://app-content.cdn.examgoal.net/image/6y3zli1mo45o46j/adbc9e45-5a9f-4f11-890f-2ffaa5e16770/e795a8a0-3b0b-11f1-89dc-0d4686aaa9a3/file-6y3zli1mo45o46k.png\" loading=\"lazy\" style=\"max-width:100%;height:auto;display:block;margin:0 auto;max-height:40vh;vertical-align:baseline\">\n<p>स्थानांतरीय गति: $F + f = Ma$</p>\n<p>केंद्र के परितः घूर्णन, बिना फिसले लुढ़कने के लिए $\\alpha = \\dfrac{a}{R}$ के साथ: $(F - f)R = I\\dfrac{a}{R} \\Rightarrow F - f = \\dfrac{I}{R^2}\\,a$</p>\n<p>दोनों समीकरणों को जोड़ने पर $f$ विलुप्त हो जाता है:</p>\n<p>$$2F = \\left(M + \\dfrac{I}{R^2}\\right)a \\Rightarrow a = \\dfrac{2F}{M + \\dfrac{I}{R^2}}$$</p>\n<p>ठोस गोला A: $M = 5m$ तथा $\\dfrac{I}{R^2} = \\dfrac{2}{5}(5m) = 2m$, अतः $a_A = \\dfrac{2F}{7m}$।</p>\n<p>गोलीय कोश B: $M = m$ तथा $\\dfrac{I}{R^2} = \\dfrac{2}{3}m$, अतः $a_B = \\dfrac{2F}{\\frac{5}{3}m} = \\dfrac{6F}{5m}$।</p>\n<p>$$\\dfrac{a_A}{a_B} = \\dfrac{2F}{7m}\\times\\dfrac{5m}{6F} = \\dfrac{10}{42} = \\dfrac{5}{21}$$</p>\n<p>अतः, सही विकल्प (A) है।</p>"
              }
            },
            "section": [
              "chapter",
              "paper"
            ],
            "subject": "physics",
            "timeAllotted": 144000,
            "topic": "combined-translational-and-rotational-motion",
            "type": "mcq",
            "year": 2026,
            "isOutOfSyllabus": false,
            "isBonus": false,
            "tags": [],
            "yearKey": "jee-main-2026-online-6th-april-evening-shift",
            "bookmark": {
              "en": {
                "title": "JEE Main 2026 (Online) 6th April Evening Shift",
                "subTitle": "Rotational Motion • Physics",
                "excerpt": "A solid sphere $(A)$ of mass $5 m$ and a spherical shell $(B)$ of mass $m$, both having same radius, are placed on a rough surface. When a force of same magnitude is applied tangentially at the highest points of $A$ and $B$, they start roll..."
              },
              "hi": {
                "title": "JEE Main 2026 (Online) 6th April Evening Shift",
                "subTitle": "Rotational Motion • Physics",
                "excerpt": "द्रव्यमान $5 m$ का एक ठोस गोला $(A)$ तथा द्रव्यमान $m$ का एक गोलीय कोश $(B)$, जिनकी त्रिज्याएँ समान हैं, एक रूक्ष सतह पर स्थित हैं। जब समान परिमाणों के बल, $A$ तथा $B$ के उच्चतम बिंदुओं पर स्पर्श रेखीय रूप से आरोपित किये जाते हैं तो वे क्रम..."
              }
            },
            "questionId": "mnsik86h",
            "from": "pq"
          },
          {
            "question_id": "mnsik85s",
            "chapter": "units-and-measurements",
            "chapterGroup": "mechanics",
            "country": "in",
            "difficulty": "medium",
            "exam": "jee-main",
            "examGroup": "jee",
            "languages": [
              "en",
              "hi"
            ],
            "marks": 4,
            "negMarks": 1,
            "paperId": "jee-main-2026-online-6th-april-evening-shift",
            "paperTitle": "JEE Main 2026 (Online) 6th April Evening Shift",
            "permalink": "p-text--match-list-i-with-list-ii--p-style-jee-main-physics-units-and-measurements-xbcpkrgy9nokahmb",
            "question": {
              "en": {
                "comprehension": null,
                "direction": null,
                "content": "<p>Match List - I with List - II.</p>\n<style type=\"text/css\">\n\n.tg  {border-collapse:collapse;border-spacing:0;}\n\n.tg td{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;\n\n  overflow:hidden;padding:10px 5px;word-break:normal;}\n\n.tg th{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;\n\n  font-weight:normal;overflow:hidden;padding:10px 5px;word-break:normal;}\n\n.tg .tg-c3ow{border-color:inherit;text-align:center;vertical-align:top}\n\n</style>\n<table class=\"tg\"><thead>\n\n  <tr>\n\n    <th class=\"tg-c3ow\" colspan=\"2\">List - I</th>\n\n    <th class=\"tg-c3ow\" colspan=\"2\">List - II</th>\n\n  </tr></thead>\n\n<tbody>\n\n  <tr>\n\n    <td class=\"tg-c3ow\">A.</td>\n\n    <td class=\"tg-c3ow\">Boltzmann constant</td>\n\n    <td class=\"tg-c3ow\">I.</td>\n\n    <td class=\"tg-c3ow\">$$<br>\\left[\\mathrm{M}^{-1} \\mathrm{~L}^3 \\mathrm{~T}^{-2}\\right]<br>$$</td>\n\n  </tr>\n\n  <tr>\n\n    <td class=\"tg-c3ow\">B.</td>\n\n    <td class=\"tg-c3ow\">Stefan's constant</td>\n\n    <td class=\"tg-c3ow\">II.</td>\n\n    <td class=\"tg-c3ow\">$$<br>\\left[\\mathrm{M} \\mathrm{~L}^2 \\mathrm{~T}^{-1}\\right]<br>$$</td>\n\n  </tr>\n\n  <tr>\n\n    <td class=\"tg-c3ow\">C.</td>\n\n    <td class=\"tg-c3ow\">Planck's constant</td>\n\n    <td class=\"tg-c3ow\">III.</td>\n\n    <td class=\"tg-c3ow\">$$<br>\\left[\\mathrm{ML}^2 \\mathrm{~T}^{-2} \\mathrm{~K}^{-1}\\right]<br>$$</td>\n\n  </tr>\n\n  <tr>\n\n    <td class=\"tg-c3ow\">D.</td>\n\n    <td class=\"tg-c3ow\">Gravitational constant</td>\n\n    <td class=\"tg-c3ow\">IV.</td>\n\n    <td class=\"tg-c3ow\">$$<br>\\left[\\mathrm{M} \\mathrm{~L}^0 \\mathrm{~T}^{-3} \\mathrm{~K}^{-4}\\right]<br>$$</td>\n\n  </tr>\n\n</tbody></table>\n<p>Choose the correct answer from the options given below :</p>",
                "options": [
                  {
                    "identifier": "A",
                    "content": "<p>A-I, B-II, C-III, D-IV</p>\n"
                  },
                  {
                    "identifier": "B",
                    "content": "<p>A-IV, B-III, C-II, D-I</p>\n"
                  },
                  {
                    "identifier": "C",
                    "content": "<p>A-III, B-IV, C-II, D-I</p>\n"
                  },
                  {
                    "identifier": "D",
                    "content": "<p>A-II, B-I, C-IV, D-III</p>"
                  }
                ],
                "explanation": "<p>For the dimensional equation of Boltzmann Constant $\\left(k_B\\right)$</p>\n<p>The average kinetic energy (E) of a gas molecule is related to temperature (T) by the equation :</p>\n<p>$$ \\mathrm{E}=\\frac{3}{2} \\mathrm{k}_{\\mathrm{B}} \\mathrm{~T} $$</p>\n<p>To find the dimensions of $\\mathrm{k}_{\\mathrm{B}}$ :</p>\n<p>$$ \\left[\\mathrm{k}_{\\mathrm{B}}\\right]=\\frac{[\\mathrm{E}]}{[\\mathrm{T}]} $$</p>\n<p>Using the formula Work $=$ Force × Distance, dimensions of energy is $[\\mathrm{E}]=\\left[\\mathrm{ML}^2 \\mathrm{~T}^{-2}\\right]$</p>\n<p>The dimensions of temperature is $[\\mathrm{T}]=[\\mathrm{K}]$</p>\n<p>So,</p>\n<p>$$ \\left[\\mathrm{k}_{\\mathrm{B}}\\right]=\\left[\\mathrm{ML}^2 \\mathrm{~T}^{-2}\\right][\\mathrm{K}]^{-1}=\\left[\\mathrm{ML}^2 \\mathrm{~T}^{-2} \\mathrm{~K}^{-1}\\right] $$</p>\n<p>Thus, (A) Boltzmann constant → (III) [ $\\mathrm{ML}^2 \\mathrm{~T}^{-2} \\mathrm{~K}^{-1}$ ]</p>\n<p>For the dimensions of Stefan's Constant ( $\\sigma$ )</p>\n<p>According to Stefan-Boltzmann law, the energy radiated per unit area per unit time $(\\mathrm{P})$ is:</p>\n<p>$$ \\mathrm{P}=\\sigma \\mathrm{T}^4 $$</p>\n<p>Where $\\mathrm{P}=\\frac{\\text { Energy }}{\\text { Area× Time }}$</p>\n<p>Dimensions of</p>\n<p>$$ [\\mathrm{P}]=\\frac{\\left[\\mathrm{ML}^2 \\mathrm{~T}^{-2}\\right]}{\\left[\\mathrm{L}^2\\right][\\mathrm{T}]}=\\left[\\mathrm{MT}^{-3}\\right] $$</p>\n<p>Dimensions of $\\mathrm{T}^4$ is $\\left[\\mathrm{K}^4\\right]$</p>\n<p>So, the dimensions of Stefan's constant is</p>\n<p>$$ [\\sigma]=\\frac{[\\mathrm{P}]}{\\left[\\mathrm{T}^4\\right]}=\\frac{\\left[\\mathrm{MT}^{-3}\\right]}{\\left[\\mathrm{K}^4\\right]}=\\left[\\mathrm{MT}^{-3} \\mathrm{~K}^{-4}\\right]=\\left[\\mathrm{ML}^0 \\mathrm{~T}^{-3} \\mathrm{~K}^{-4}\\right] $$</p>\n<p>Thus, (B) Stefan's constant → (IV)[ $\\mathrm{ML}^0 \\mathrm{~T}^{-3} \\mathrm{~K}^{-4}$ ]</p>\n<p>For the dimensions of Planck's Constant (h):</p>\n<p>The energy (E) of a photon is given by $E=h \\nu$, where $\\nu$ is frequency (Time ${ }^{-1}$ ).</p>\n<p>So, the dimension of Planck's constant is</p>\n<p>$[\\mathrm{h}]=\\frac{[\\mathrm{E}]}{[v]}=\\frac{\\left[\\mathrm{ML}^2 \\mathrm{~T}^{-2}\\right]}{\\left[\\mathrm{T}^{-1}\\right]}$</p>\n<p>$$\\Rightarrow $$ $$ [\\mathrm{h}]=\\left[\\mathrm{ML}^2 \\mathrm{~T}^{-1}\\right] $$</p>\n<p>Thus, (C) Planck's constant → (II)[ $\\mathrm{ML}^2 \\mathrm{~T}^{-1}$ ]</p>\n<p>For the dimensions of Gravitational Constant (G):</p>\n<p>From Newton's law of gravitation $F=\\frac{G m_1 m_2}{r^2} \\Rightarrow G=\\frac{F r^2}{m_1 m_2}$</p>\n<p>The dimensions of Force is $[\\mathrm{F}]=\\left[\\mathrm{MLT}^{-2}\\right]$</p>\n<p>The dimensions of Distance squared is $\\left[\\mathrm{r}^2\\right]=\\left[\\mathrm{L}^2\\right]$</p>\n<p>The dimensions of mass squared is $\\left[\\mathrm{m}_1 \\mathrm{~m}_2\\right]=\\left[\\mathrm{M}^2\\right]$</p>\n<p>So, the dimensions of Gravitational constant is</p>\n<p>$$ [\\mathrm{G}]=\\frac{\\left[\\mathrm{MLT}^{-2}\\right]\\left[\\mathrm{L}^2\\right]}{\\left[\\mathrm{M}^2\\right]}=\\left[\\mathrm{M}^{-1} \\mathrm{~L}^3 \\mathrm{~T}^{-2}\\right] $$</p>\n<p>Thus (D) Gravitational constant $\\rightarrow$ (I) $\\left[\\mathrm{M}^{-1} \\mathrm{~L}^3 \\mathrm{~T}^{-2}\\right]$</p>\n<p>$$ \\mathrm{A} \\rightarrow \\mathrm{III}, \\mathrm{~B} \\rightarrow \\mathrm{IV}, \\mathrm{C} \\rightarrow \\mathrm{II}, \\mathrm{D} \\rightarrow \\mathrm{I} $$</p>\n<p>Therefore, the correct option is (C).</p>"
              },
              "hi": {
                "direction": null,
                "comprehension": null,
                "content": "<p>सूची - I का सूची - II के साथ मिलान करें :</p>\n<style type=\"text/css\">\n\n.tg  {border-collapse:collapse;border-spacing:0;}\n\n.tg td{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;\n\n  overflow:hidden;padding:10px 5px;word-break:normal;}\n\n.tg th{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;\n\n  font-weight:normal;overflow:hidden;padding:10px 5px;word-break:normal;}\n\n.tg .tg-c3ow{border-color:inherit;text-align:center;vertical-align:top}\n\n</style>\n<table class=\"tg\"><thead>\n\n  <tr>\n\n    <th class=\"tg-c3ow\" colspan=\"2\">सूची - I</th>\n\n    <th class=\"tg-c3ow\" colspan=\"2\">सूची - II</th>\n\n  </tr></thead>\n\n<tbody>\n\n  <tr>\n\n    <td class=\"tg-c3ow\">A.</td>\n\n    <td class=\"tg-c3ow\">बोल्ट्ज़मान नियतांक</td>\n\n    <td class=\"tg-c3ow\">I.</td>\n\n    <td class=\"tg-c3ow\">$$<br>\\left[\\mathrm{M}^{-1} \\mathrm{~L}^3 \\mathrm{~T}^{-2}\\right]<br>$$</td>\n\n  </tr>\n\n  <tr>\n\n    <td class=\"tg-c3ow\">B.</td>\n\n    <td class=\"tg-c3ow\">स्टीफन नियतांक</td>\n\n    <td class=\"tg-c3ow\">II.</td>\n\n    <td class=\"tg-c3ow\">$$<br>\\left[\\mathrm{M} \\mathrm{~L}^2 \\mathrm{~T}^{-1}\\right]<br>$$</td>\n\n  </tr>\n\n  <tr>\n\n    <td class=\"tg-c3ow\">C.</td>\n\n    <td class=\"tg-c3ow\">प्लांक नियतांक</td>\n\n    <td class=\"tg-c3ow\">III.</td>\n\n    <td class=\"tg-c3ow\">$$<br>\\left[\\mathrm{M} \\mathrm{~L}^2 \\mathrm{~T}^{-2} \\mathrm{~K}^{-1}\\right]<br>$$</td>\n\n  </tr>\n\n  <tr>\n\n    <td class=\"tg-c3ow\">D.</td>\n\n    <td class=\"tg-c3ow\">गुरुत्वीय नियतांक</td>\n\n    <td class=\"tg-c3ow\">IV.</td>\n\n    <td class=\"tg-c3ow\">$$<br>\\left[\\mathrm{M} \\mathrm{~L}^0 \\mathrm{~T}^{-3} \\mathrm{~K}^{-4}\\right]<br>$$</td>\n\n  </tr>\n\n</tbody></table>\n<p>नीचे दिए गए विकल्पों में से सही उत्तर चुनें :</p>",
                "options": [
                  {
                    "identifier": "A",
                    "content": "<p>A-I, B-II, C-III, D-IV</p>"
                  },
                  {
                    "identifier": "B",
                    "content": "<p>A-IV, B-III, C-II, D-I</p>"
                  },
                  {
                    "identifier": "C",
                    "content": "<p>A-III, B-IV, C-II, D-I</p>"
                  },
                  {
                    "identifier": "D",
                    "content": "<p>A-II, B-I, C-IV, D-III</p>"
                  }
                ],
                "explanation": "<p>बोल्ट्ज़मैन नियतांक $\\left(k_B\\right)$ के विमीय समीकरण के लिए</p>\n<p>एक गैस अणु की औसत गतिज ऊर्जा (E) तापमान (T) से निम्नलिखित समीकरण द्वारा संबंधित है :</p>\n<p>$$ \\mathrm{E}=\\frac{3}{2} \\mathrm{k}_{\\mathrm{B}} \\mathrm{~T} $$</p>\n<p>$\\mathrm{k}_{\\mathrm{B}}$ की विमाएँ ज्ञात करने के लिए :</p>\n<p>$$ \\left[\\mathrm{k}_{\\mathrm{B}}\\right]=\\frac{[\\mathrm{E}]}{[\\mathrm{T}]} $$</p>\n<p>सूत्र कार्य $=$ बल × दूरी का उपयोग करने पर, ऊर्जा की विमा $[\\mathrm{E}]=\\left[\\mathrm{ML}^2 \\mathrm{~T}^{-2}\\right]$ है</p>\n<p>तापमान की विमा $[\\mathrm{T}]=[\\mathrm{K}]$ है</p>\n<p>इसलिए,</p>\n<p>$$ \\left[\\mathrm{k}_{\\mathrm{B}}\\right]=\\left[\\mathrm{ML}^2 \\mathrm{~T}^{-2}\\right][\\mathrm{K}]^{-1}=\\left[\\mathrm{ML}^2 \\mathrm{~T}^{-2} \\mathrm{~K}^{-1}\\right] $$</p>\n<p>इस प्रकार, (A) बोल्ट्ज़मैन नियतांक → (III) [ $\\mathrm{ML}^2 \\mathrm{~T}^{-2} \\mathrm{~K}^{-1}$ ]</p>\n<p>स्टीफन नियतांक ( $\\sigma$ ) की विमाओं के लिए</p>\n<p>स्टीफन-बोल्ट्ज़मैन नियम के अनुसार, प्रति इकाई क्षेत्रफल प्रति इकाई समय विकिरित ऊर्जा $(\\mathrm{P})$ है:</p>\n<p>$$ \\mathrm{P}=\\sigma \\mathrm{T}^4 $$</p>\n<p>जहाँ $\\mathrm{P}=\\frac{\\text { ऊर्जा }}{\\text { क्षेत्रफल } \\times \\text { समय }}$</p>\n<p>विमाएँ</p>\n<p>$$ [\\mathrm{P}]=\\frac{\\left[\\mathrm{ML}^2 \\mathrm{~T}^{-2}\\right]}{\\left[\\mathrm{L}^2\\right][\\mathrm{T}]}=\\left[\\mathrm{MT}^{-3}\\right] $$</p>\n<p>$\\mathrm{T}^4$ की विमा $\\left[\\mathrm{K}^4\\right]$ है</p>\n<p>इसलिए, स्टीफन नियतांक की विमा है</p>\n<p>$$ [\\sigma]=\\frac{[\\mathrm{P}]}{\\left[\\mathrm{T}^4\\right]}=\\frac{\\left[\\mathrm{MT}^{-3}\\right]}{\\left[\\mathrm{K}^4\\right]}=\\left[\\mathrm{MT}^{-3} \\mathrm{~K}^{-4}\\right]=\\left[\\mathrm{ML}^0 \\mathrm{~T}^{-3} \\mathrm{~K}^{-4}\\right] $$</p>\n<p>इस प्रकार, (B) स्टीफन नियतांक → (IV)[ $\\mathrm{ML}^0 \\mathrm{~T}^{-3} \\mathrm{~K}^{-4}$ ]</p>\n<p>प्लांक नियतांक (h) की विमाओं के लिए:</p>\n<p>एक फोटॉन की ऊर्जा (E), $E=h \\nu$ द्वारा दी जाती है, जहाँ $\\nu$ आवृत्ति (समय ${ }^{-1}$ ) है।</p>\n<p>इसलिए, प्लांक नियतांक की विमा है</p>\n<p>$[\\mathrm{h}]=\\frac{[\\mathrm{E}]}{[v]}=\\frac{\\left[\\mathrm{ML}^2 \\mathrm{~T}^{-2}\\right]}{\\left[\\mathrm{T}^{-1}\\right]}$</p>\n<p>$$\\Rightarrow $$ $$ [\\mathrm{h}]=\\left[\\mathrm{ML}^2 \\mathrm{~T}^{-1}\\right] $$</p>\n<p>इस प्रकार, (C) प्लांक नियतांक → (II)[ $\\mathrm{ML}^2 \\mathrm{~T}^{-1}$ ]</p>\n<p>गुरुत्वाकर्षण नियतांक (G) की विमाओं के लिए:</p>\n<p>न्यूटन के गुरुत्वाकर्षण के नियम से $F=\\frac{G m_1 m_2}{r^2} \\Rightarrow G=\\frac{F r^2}{m_1 m_2}$</p>\n<p>बल की विमा $[\\mathrm{F}]=\\left[\\mathrm{MLT}^{-2}\\right]$ है</p>\n<p>दूरी के वर्ग की विमा $\\left[\\mathrm{r}^2\\right]=\\left[\\mathrm{L}^2\\right]$ है</p>\n<p>द्रव्यमान के वर्ग की विमा $\\left[\\mathrm{m}_1 \\mathrm{~m}_2\\right]=\\left[\\mathrm{M}^2\\right]$ है</p>\n<p>इसलिए, गुरुत्वाकर्षण नियतांक की विमा है</p>\n<p>$$ [\\mathrm{G}]=\\frac{\\left[\\mathrm{MLT}^{-2}\\right]\\left[\\mathrm{L}^2\\right]}{\\left[\\mathrm{M}^2\\right]}=\\left[\\mathrm{M}^{-1} \\mathrm{~L}^3 \\mathrm{~T}^{-2}\\right] $$</p>\n<p>इस प्रकार (D) गुरुत्वाकर्षण नियतांक $\\rightarrow$ (I) $\\left[\\mathrm{M}^{-1} \\mathrm{~L}^3 \\mathrm{~T}^{-2}\\right]$</p>\n<p>$$ \\mathrm{A} \\rightarrow \\mathrm{III}, \\mathrm{~B} \\rightarrow \\mathrm{IV}, \\mathrm{C} \\rightarrow \\mathrm{II}, \\mathrm{D} \\rightarrow \\mathrm{I} $$</p>\n<p>इसलिए, सही विकल्प (C) है।</p>"
              }
            },
            "section": [
              "chapter",
              "paper"
            ],
            "subject": "physics",
            "timeAllotted": 144000,
            "topic": "dimensions-of-physical-quantities",
            "type": "mcq",
            "year": 2026,
            "isOutOfSyllabus": false,
            "isBonus": false,
            "yearKey": "jee-main-2026-online-6th-april-evening-shift",
            "bookmark": {
              "en": {
                "title": "JEE Main 2026 (Online) 6th April Evening Shift",
                "subTitle": "Units and Measurements • Physics",
                "excerpt": "Match List - I with List - II.\n\n\n.tg  {border-collapse:collapse;border-spacing:0;}\n\n.tg td{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;\n\n  overflow:hidden;padding:10px 5px;word-break:n..."
              },
              "hi": {
                "title": "JEE Main 2026 (Online) 6th April Evening Shift",
                "subTitle": "Units and Measurements • Physics",
                "excerpt": "सूची - I का सूची - II के साथ मिलान करें :\n\n\n.tg  {border-collapse:collapse;border-spacing:0;}\n\n.tg td{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;\n\n  overflow:hidden;padding:10px 5px;w..."
              }
            },
            "questionId": "mnsik85s",
            "from": "pq"
          },
          {
            "question_id": "mnsik84m",
            "chapter": "units-and-measurements",
            "chapterGroup": "mechanics",
            "country": "in",
            "difficulty": "easy",
            "exam": "jee-main",
            "examGroup": "jee",
            "languages": [
              "en",
              "hi"
            ],
            "marks": 4,
            "negMarks": 1,
            "paperId": "jee-main-2026-online-6th-april-evening-shift",
            "paperTitle": "JEE Main 2026 (Online) 6th April Evening Shift",
            "permalink": "pthe-percentage-error-in-the-calculated-volume-of-a-sphere-jee-main-physics-units-and-measurements-5h9tltwlmgoaxcmz",
            "question": {
              "en": {
                "comprehension": null,
                "direction": null,
                "content": "<p>The percentage error in the calculated volume of a sphere, if there is $2 \\%$ error in its diameter measurement, is $\\_\\_\\_\\_$ .</p>",
                "options": [
                  {
                    "identifier": "A",
                    "content": "<p>1</p>"
                  },
                  {
                    "identifier": "B",
                    "content": "<p>2</p>"
                  },
                  {
                    "identifier": "C",
                    "content": "<p>6</p>"
                  },
                  {
                    "identifier": "D",
                    "content": "<p>8</p>"
                  }
                ],
                "explanation": "<p>The volume $V$ of a sphere is given by the formula $V=\\frac{4}{3} \\pi r^3$, where $r$ is the radius of the sphere.</p>\n<p>Since the error is given in terms of diameter (D), we express the radius as $r=\\frac{D}{2}$.</p>\n<p>Substituting this into the volume formula:</p>\n<p>$$ \\mathrm{V}=\\frac{4}{3} \\pi\\left(\\frac{\\mathrm{D}}{2}\\right)^3 $$</p>\n<p>$$\\Rightarrow $$ $\\mathrm{V}=\\frac{4}{3} \\pi\\left(\\frac{\\mathrm{D}^3}{8}\\right)$</p>\n<p>$$\\Rightarrow $$ $$ V=\\frac{1}{6} \\pi D^3 $$</p>\n<p>To find the relative error, we take the natural logarithm $(\\ln )$ on both sides of the equation :</p>\n<p>$$ \\ln (V)=\\ln \\left(\\frac{\\pi}{6}\\right)+\\ln \\left(D^3\\right) $$</p>\n<p>$$\\Rightarrow $$ $$ \\ln (V)=\\ln \\left(\\frac{\\pi}{6}\\right)+3 \\ln (D) $$</p>\n<p>Now, on differentiating both sides.</p>\n<p>$$ \\frac{\\mathrm{dV}}{\\mathrm{~V}}=0+3\\left(\\frac{\\mathrm{dD}}{\\mathrm{D}}\\right) $$</p>\n<p>$$\\Rightarrow $$ $$ \\frac{\\mathrm{dV}}{\\mathrm{~V}}=3 \\frac{\\mathrm{dD}}{\\mathrm{D}} $$</p>\n<p>To express this as a percentage error, we multiply both sides by 100 :</p>\n<p>$$ \\left(\\frac{\\mathrm{dV}}{\\mathrm{~V}} \\times 100\\right)=3 \\times\\left(\\frac{\\mathrm{dD}}{\\mathrm{D}} \\times 100\\right) $$</p>\n<p>It is given that the percentage error in the diameter is $2 \\%$.</p>\n<p>$$ \\frac{d D}{D} \\times 100=2 \\% $$</p>\n<p>So, percentage error in Volume $=3 \\times 2 \\%$</p>\n<p>Percentage error in Volume $=6 \\%$</p>\n<p>Therefore, the correct option is (C).</p>"
              },
              "hi": {
                "direction": null,
                "comprehension": null,
                "content": "<p>यदि व्यास के मापन में त्रुटि $2 \\%$ है तो गोले के आयतन की गणना में प्रतिशत त्रुटि $\\_\\_\\_\\_$ है।</p>",
                "options": [
                  {
                    "identifier": "A",
                    "content": "<p>1</p>\n"
                  },
                  {
                    "identifier": "B",
                    "content": "<p>2</p>\n"
                  },
                  {
                    "identifier": "C",
                    "content": "<p>6</p>\n"
                  },
                  {
                    "identifier": "D",
                    "content": "<p>8</p>"
                  }
                ],
                "explanation": "<p>एक गोले का आयतन $V$ सूत्र $V=\\frac{4}{3} \\pi r^3$ द्वारा दिया जाता है, जहाँ $r$ गोले की त्रिज्या है।</p>\n<p>चूँकि त्रुटि व्यास (D) के पदों में दी गई है, इसलिए हम त्रिज्या को $r=\\frac{D}{2}$ के रूप में व्यक्त करते हैं।</p>\n<p>इसे आयतन के सूत्र में प्रतिस्थापित करने पर:</p>\n<p>$$ \\mathrm{V}=\\frac{4}{3} \\pi\\left(\\frac{\\mathrm{D}}{2}\\right)^3 $$</p>\n<p>$$\\Rightarrow $$ $\\mathrm{V}=\\frac{4}{3} \\pi\\left(\\frac{\\mathrm{D}^3}{8}\\right)$</p>\n<p>$$\\Rightarrow $$ $$ V=\\frac{1}{6} \\pi D^3 $$</p>\n<p>आपेक्षिक त्रुटि ज्ञात करने के लिए, हम समीकरण के दोनों पक्षों का प्राकृत लघुगणक $(\\ln )$ लेते हैं:</p>\n<p>$$ \\ln (V)=\\ln \\left(\\frac{\\pi}{6}\\right)+\\ln \\left(D^3\\right) $$</p>\n<p>$$\\Rightarrow $$ $$ \\ln (V)=\\ln \\left(\\frac{\\pi}{6}\\right)+3 \\ln (D) $$</p>\n<p>अब, दोनों पक्षों का अवकलन करने पर:</p>\n<p>$$ \\frac{\\mathrm{dV}}{\\mathrm{~V}}=0+3\\left(\\frac{\\mathrm{dD}}{\\mathrm{D}}\\right) $$</p>\n<p>$$\\Rightarrow $$ $$ \\frac{\\mathrm{dV}}{\\mathrm{~V}}=3 \\frac{\\mathrm{dD}}{\\mathrm{D}} $$</p>\n<p>इसे प्रतिशत त्रुटि के रूप में व्यक्त करने के लिए, हम दोनों पक्षों को 100 से गुणा करते हैं:</p>\n<p>$$ \\left(\\frac{\\mathrm{dV}}{\\mathrm{~V}} \\times 100\\right)=3 \\times\\left(\\frac{\\mathrm{dD}}{\\mathrm{D}} \\times 100\\right) $$</p>\n<p>यह दिया गया है कि व्यास में प्रतिशत त्रुटि $2 \\%$ है।</p>\n<p>$$ \\frac{d D}{D} \\times 100=2 \\% $$</p>\n<p>अतः, आयतन में प्रतिशत त्रुटि $=3 \\times 2 \\%$</p>\n<p>आयतन में प्रतिशत त्रुटि $=6 \\%$</p>\n<p>इसलिए, सही विकल्प (C) है।</p>"
              }
            },
            "section": [
              "chapter",
              "paper"
            ],
            "subject": "physics",
            "timeAllotted": 144000,
            "topic": "errors-in-measurement",
            "type": "mcq",
            "year": 2026,
            "isOutOfSyllabus": false,
            "isBonus": false,
            "tags": [],
            "yearKey": "jee-main-2026-online-6th-april-evening-shift",
            "bookmark": {
              "en": {
                "title": "JEE Main 2026 (Online) 6th April Evening Shift",
                "subTitle": "Units and Measurements • Physics",
                "excerpt": "The percentage error in the calculated volume of a sphere, if there is $2 \\%$ error in its diameter measurement, is $\\_\\_\\_\\_$ ."
              },
              "hi": {
                "title": "JEE Main 2026 (Online) 6th April Evening Shift",
                "subTitle": "Units and Measurements • Physics",
                "excerpt": "यदि व्यास के मापन में त्रुटि $2 \\%$ है तो गोले के आयतन की गणना में प्रतिशत त्रुटि $\\_\\_\\_\\_$ है।"
              }
            },
            "questionId": "mnsik84m",
            "from": "pq"
          }
        ],
        "instructions": null
      },
      {
        "id": "3bc2af00-7dcd-4e92-9c3d-9aa9509b0654",
        "title": "PHYSICS : SECTION B",
        "description": null,
        "maxMarks": 20,
        "maxNegMarks": 5,
        "timeAllotted": 720000,
        "totalQuestions": 5,
        "optional": [],
        "questions": [
          {
            "question_id": "mnsik8p9",
            "chapter": "geometrical-optics",
            "chapterGroup": "optics",
            "country": "in",
            "difficulty": "medium",
            "exam": "jee-main",
            "examGroup": "jee",
            "languages": [
              "en",
              "hi"
            ],
            "marks": 4,
            "negMarks": 1,
            "paperId": "jee-main-2026-online-6th-april-evening-shift",
            "paperTitle": "JEE Main 2026 (Online) 6th April Evening Shift",
            "permalink": "pa-concave-mirror-of-focal-length-10-cm-forms-an-image-whi-jee-main-physics-units-and-measurements-4wxz1xnambnosdcp",
            "question": {
              "en": {
                "comprehension": null,
                "direction": null,
                "content": "<p>A concave mirror of focal length 10 cm forms an image which is double the size of object when the object is placed at two different positions. The distance between the two positions of the object is</p>\n<p>$\\_\\_\\_\\_$ cm.</p>",
                "options": [],
                "explanation": "<p>For a mirror, magnification is given as $\\mathrm{m}=-\\frac{\\mathrm{v}}{\\mathrm{u}}$, where v is the image distance and u is the object distance.</p>\n<p>From the mirror formula $\\frac{1}{v}+\\frac{1}{u}=\\frac{1}{f}$ :</p>\n<p>$$ \\frac{1}{v}=\\frac{1}{f}-\\frac{1}{u}=\\frac{u-f}{u f} \\Rightarrow v=\\frac{u f}{u-f} $$</p>\n<p>Substituting v into the magnification formula:</p>\n<p>$$ \\mathrm{m}=-\\frac{\\mathrm{f}}{\\mathrm{u}-\\mathrm{f}}=\\frac{\\mathrm{f}}{\\mathrm{f}-\\mathrm{u}} $$</p>\n<p>A concave mirror ( $\\mathrm{f}=-10 \\mathrm{~cm}$ ) produces a magnification $|\\mathrm{m}|=2$ in two cases:</p>\n<p><b>Case 1 :</b> Real Image ( $\\mathrm{m}=-2$ )</p>\n<p>$$ -2=-\\frac{10}{-10-\\mathrm{u}_1} $$</p>\n<p>$$\\Rightarrow $$ $$ 20+2 \\mathrm{u}_1=-10 \\Rightarrow 2 \\mathrm{u}_1=-30 \\Rightarrow \\mathrm{u}_1=-15 \\mathrm{~cm} $$</p>\n<p><b>Case 2 :</b> Virtual Image ( $\\mathrm{m}=+2$ )</p>\n<p>$$ 2=-\\frac{10}{-10-\\mathrm{u}_2} $$</p>\n<p>$$\\Rightarrow $$ $$ -20-2 \\mathrm{u}_2=-10 \\Rightarrow-2 \\mathrm{u}_2=10 \\Rightarrow \\mathrm{u}_2=-5 \\mathrm{~cm} $$</p>\n<p>The distance between the two object positions is:</p>\n<p>$$ \\Delta \\mathrm{u}=\\left|\\mathrm{u}_1-\\mathrm{u}_2\\right|=|-15-(-5)|=|-10|=10 \\mathrm{~cm} $$</p>\n<p>Therefore, the distance between the two positions is 10 cm .</p>"
              },
              "hi": {
                "direction": null,
                "comprehension": null,
                "content": "<p>दो भिन्न स्थितियों पर एक वस्तु को रखने पर, 10 cm फोकस दूरी का एक अवतल दर्पण वस्तु के आकार का दोगुना प्रतिबिंब बनाता है। वस्तु की दोनों स्थितियों के बीच की दूरी $\\_\\_\\_\\_$ cm है।</p>",
                "options": [],
                "explanation": "<p>एक दर्पण के लिए, आवर्धन को $\\mathrm{m}=-\\frac{\\mathrm{v}}{\\mathrm{u}}$ द्वारा दिया जाता है, जहाँ v प्रतिबिंब की दूरी है और u वस्तु की दूरी है।</p>\n<p>दर्पण सूत्र $\\frac{1}{v}+\\frac{1}{u}=\\frac{1}{f}$ से :</p>\n<p>$$ \\frac{1}{v}=\\frac{1}{f}-\\frac{1}{u}=\\frac{u-f}{u f} \\Rightarrow v=\\frac{u f}{u-f} $$</p>\n<p>आवर्धन सूत्र में v का मान रखने पर:</p>\n<p>$$ \\mathrm{m}=-\\frac{\\mathrm{f}}{\\mathrm{u}-\\mathrm{f}}=\\frac{\\mathrm{f}}{\\mathrm{f}-\\mathrm{u}} $$</p>\n<p>एक अवतल दर्पण ( $\\mathrm{f}=-10 \\mathrm{~cm}$ ) दो स्थितियों में आवर्धन $|\\mathrm{m}|=2$ उत्पन्न करता है:</p>\n<p><b>स्थिति 1 :</b> वास्तविक प्रतिबिंब ( $\\mathrm{m}=-2$ )</p>\n<p>$$ -2=-\\frac{10}{-10-\\mathrm{u}_1} $$</p>\n<p>$$\\Rightarrow $$ $$ 20+2 \\mathrm{u}_1=-10 \\Rightarrow 2 \\mathrm{u}_1=-30 \\Rightarrow \\mathrm{u}_1=-15 \\mathrm{~cm} $$</p>\n<p><b>स्थिति 2 :</b> आभासी प्रतिबिंब ( $\\mathrm{m}=+2$ )</p>\n<p>$$ 2=-\\frac{10}{-10-\\mathrm{u}_2} $$</p>\n<p>$$\\Rightarrow $$ $$ -20-2 \\mathrm{u}_2=-10 \\Rightarrow-2 \\mathrm{u}_2=10 \\Rightarrow \\mathrm{u}_2=-5 \\mathrm{~cm} $$</p>\n<p>वस्तु की दोनों स्थितियों के बीच की दूरी है:</p>\n<p>$$ \\Delta \\mathrm{u}=\\left|\\mathrm{u}_1-\\mathrm{u}_2\\right|=|-15-(-5)|=|-10|=10 \\mathrm{~cm} $$</p>\n<p>इसलिए, दोनों स्थितियों के बीच की दूरी 10 cm है।</p>"
              }
            },
            "section": [
              "chapter",
              "paper"
            ],
            "subject": "physics",
            "timeAllotted": 144000,
            "topic": "reflection-of-light",
            "type": "integer",
            "year": 2026,
            "isOutOfSyllabus": false,
            "isBonus": false,
            "tags": [],
            "yearKey": "jee-main-2026-online-6th-april-evening-shift",
            "bookmark": {
              "en": {
                "title": "JEE Main 2026 (Online) 6th April Evening Shift",
                "subTitle": "Geometrical Optics • Physics",
                "excerpt": "A concave mirror of focal length 10 cm forms an image which is double the size of object when the object is placed at two different positions. The distance between the two positions of the object is\n$\\_\\_\\_\\_$ cm."
              },
              "hi": {
                "title": "JEE Main 2026 (Online) 6th April Evening Shift",
                "subTitle": "Geometrical Optics • Physics",
                "excerpt": "दो भिन्न स्थितियों पर एक वस्तु को रखने पर, 10 cm फोकस दूरी का एक अवतल दर्पण वस्तु के आकार का दोगुना प्रतिबिंब बनाता है। वस्तु की दोनों स्थितियों के बीच की दूरी $\\_\\_\\_\\_$ cm है।"
              }
            },
            "questionId": "mnsik8p9",
            "from": "pq"
          },
          {
            "question_id": "mnsik8oh",
            "chapter": "current-electricity",
            "chapterGroup": "electricity",
            "country": "in",
            "difficulty": "medium",
            "exam": "jee-main",
            "examGroup": "jee",
            "languages": [
              "en",
              "hi"
            ],
            "marks": 4,
            "negMarks": 1,
            "paperId": "jee-main-2026-online-6th-april-evening-shift",
            "paperTitle": "JEE Main 2026 (Online) 6th April Evening Shift",
            "permalink": "ptwo-cells-of-emfs-1-v-and-2-v-and-internal-resistance-2-jee-main-physics-units-and-measurements-61s5u4vzo7tropv6",
            "question": {
              "en": {
                "comprehension": null,
                "direction": null,
                "content": "<p>Two cells of emfs 1 V and 2 V and internal resistance $2 \\Omega$ and $1 \\Omega$, respectively connected in parallel, gave a current of 1 A through an external resistance. If the polarity of one cell is reversed, then value of current through the external resistance will be $\\frac{\\alpha}{5} \\mathrm{~A}$. The value of $\\alpha$ is $\\_\\_\\_\\_$.</p>",
                "options": [],
                "explanation": "<p>When two cells with emfs $\\varepsilon_1, \\varepsilon_2$ and internal resistances $r_1, r_2$ are connected in parallel, the equivalent $\\operatorname{emf}\\left(\\varepsilon_{\\mathrm{eq}}\\right)$ and equivalent internal resistance $\\left(\\mathrm{r}_{\\mathrm{eq}}\\right)$ are :</p>\n<p>$$ \\varepsilon_{\\mathrm{eq}}=\\frac{\\frac{\\varepsilon_1}{\\mathrm{r}_1}+\\frac{\\varepsilon_2}{\\mathrm{r}_2}}{\\frac{1}{\\mathrm{r}_1}+\\frac{1}{\\mathrm{r}_2}}=\\frac{\\varepsilon_1 \\mathrm{r}_2+\\varepsilon_2 \\mathrm{r}_1}{\\mathrm{r}_1+\\mathrm{r}_2} $$</p>\n<p>$$ \\mathrm{r}_{\\mathrm{eq}}=\\frac{\\mathrm{r}_1 \\mathrm{r}_2}{\\mathrm{r}_1+\\mathrm{r}_2} $$</p>\n<p><b>Case 1 :</b> Cells are connected with same polarity</p>\n<p><img alt=\"JEE Main 2026 (Online) 6th April Evening Shift Physics - Current Electricity Question 26 English Explanation 1\" src=\"https://app-content.cdn.examgoal.net/fly/@width/image/6y3zli1mo4k6dwa/5d5b0056-40d8-4370-b8ed-7020d28ae4e0/a37673a0-3b44-11f1-a2ba-f57fd97b4b05/file-6y3zli1mo4k6dwb.png?format=png\" data-orsrc=\"https://app-content.cdn.examgoal.net/image/6y3zli1mo4k6dwa/5d5b0056-40d8-4370-b8ed-7020d28ae4e0/a37673a0-3b44-11f1-a2ba-f57fd97b4b05/file-6y3zli1mo4k6dwb.png\" loading=\"lazy\" style=\"max-width:100%;height:auto;display:block;margin:0 auto;max-height:40vh;vertical-align:baseline\"></p>\n<p>The voltages and internal resistances of two cells are $\\varepsilon_1=1 \\mathrm{~V}, \\mathrm{r}_1=2 \\Omega$ and $\\varepsilon_2=2 \\mathrm{~V}, \\mathrm{r}_2=1 \\Omega$.</p>\n<p>$$ \\varepsilon_{\\mathrm{eq}}=\\frac{(1 \\times 1)+(2 \\times 2)}{2+1}=\\frac{1+4}{3}=\\frac{5}{3} \\mathrm{~V} $$</p>\n<p>The equivalent internal resistance is,</p>\n<p>$$ \\mathrm{r}_{\\mathrm{eq}}=\\frac{2 \\times 1}{2+1}=\\frac{2}{3} \\Omega $$</p>\n<p>The current I through external resistance R is :</p>\n<p>$$ I=\\frac{\\varepsilon_{\\mathrm{eq}}}{R+r_{\\mathrm{eq}}} $$</p>\n<p>$$\\Rightarrow $$ $$ 1=\\frac{5 / 3}{\\mathrm{R}+\\frac{2}{3}} \\Rightarrow \\mathrm{R}+\\frac{2}{3}=\\frac{5}{3} \\Rightarrow \\mathrm{R}=1 \\Omega $$</p>\n<p><b>Case 2</b> : Polarity of One Cell Reversed</p>\n<p><img alt=\"JEE Main 2026 (Online) 6th April Evening Shift Physics - Current Electricity Question 26 English Explanation 2\" src=\"https://app-content.cdn.examgoal.net/fly/@width/image/6y3zli1mo4k93zt/648328c6-f095-428f-abf1-53447a836305/ef3db690-3b44-11f1-a2ba-f57fd97b4b05/file-6y3zli1mo4k93zu.png?format=png\" data-orsrc=\"https://app-content.cdn.examgoal.net/image/6y3zli1mo4k93zt/648328c6-f095-428f-abf1-53447a836305/ef3db690-3b44-11f1-a2ba-f57fd97b4b05/file-6y3zli1mo4k93zu.png\" loading=\"lazy\" style=\"max-width:100%;height:auto;display:block;margin:0 auto;max-height:40vh;vertical-align:baseline\"></p>\n<p>If we reverse the 1 V cell, its emf becomes -1 V .</p>\n<p>The equivalent emf of combination is,</p>\n<p>$$ \\varepsilon_{\\mathrm{eq}}^{\\prime}=\\frac{(-1 \\times 1)+(2 \\times 2)}{2+1}=\\frac{-1+4}{3}=\\frac{3}{3}=1 \\mathrm{~V} $$</p>\n<p>The equivalent internal resistance $\\mathrm{r}_{\\mathrm{eq}}$ remains $\\frac{2}{3} \\Omega$.</p>\n<p>So, the new current $\\mathrm{I}^{\\prime}$ across the external resistance is:</p>\n<p>$$ I^{\\prime}=\\frac{\\varepsilon_{\\mathrm{eq}}^{\\prime}}{R+r_{\\mathrm{eq}}}=\\frac{1}{1+\\frac{2}{3}}=\\frac{1}{5 / 3}=\\frac{3}{5} \\mathrm{~A} $$</p>\n<p>It is given that $\\mathrm{I}^{\\prime}=\\frac{\\alpha}{5}$ :</p>\n<p>$$ \\frac{3}{5}=\\frac{\\alpha}{5} \\Rightarrow \\alpha=3 $$</p>\n<p>Therefore, the value of $\\alpha$ is 3 .</p>"
              },
              "hi": {
                "direction": null,
                "comprehension": null,
                "content": "<p>पार्श्व क्रम में संयोजित क्रमशः emf 1 V तथा 2 V और आंतरिक प्रतिरोध $2 \\Omega$ तथा $1 \\Omega$ के दो सेलों ने एक बाह्य प्रतिरोध से होकर 1 A की धारा प्रदान की। यदि एक सेल की ध्रुवणता को विपरीत कर दिया जाए, तो बाह्य प्रतिरोध से होकर प्रवाहित धारा का मान $\\frac{\\alpha}{5} \\mathrm{~A}$ होगा। $\\alpha$ का मान $\\_\\_\\_\\_$ है।</p>",
                "options": [],
                "explanation": "<p>जब $\\varepsilon_1, \\varepsilon_2$ विद्युत वाहक बल (emfs) और $r_1, r_2$ आंतरिक प्रतिरोधों वाले दो सेलों को समानांतर क्रम में जोड़ा जाता है, तो समतुल्य $\\operatorname{emf}\\left(\\varepsilon_{\\mathrm{eq}}\\right)$ और समतुल्य आंतरिक प्रतिरोध $\\left(\\mathrm{r}_{\\mathrm{eq}}\\right)$ होते हैं :</p>\n<p>$$ \\varepsilon_{\\mathrm{eq}}=\\frac{\\frac{\\varepsilon_1}{\\mathrm{r}_1}+\\frac{\\varepsilon_2}{\\mathrm{r}_2}}{\\frac{1}{\\mathrm{r}_1}+\\frac{1}{\\mathrm{r}_2}}=\\frac{\\varepsilon_1 \\mathrm{r}_2+\\varepsilon_2 \\mathrm{r}_1}{\\mathrm{r}_1+\\mathrm{r}_2} $$</p>\n<p>$$ \\mathrm{r}_{\\mathrm{eq}}=\\frac{\\mathrm{r}_1 \\mathrm{r}_2}{\\mathrm{r}_1+\\mathrm{r}_2} $$</p>\n<p><b>स्थिति 1 :</b> सेल समान ध्रुवता के साथ जुड़े हुए हैं</p>\n<p><img alt=\"JEE Main 2026 (Online) 6th April Evening Shift Physics - Current Electricity Question 26 Hindi Explanation 1\" src=\"https://app-content.cdn.examgoal.net/fly/@width/image/6y3zli1mo4k6dwa/5d5b0056-40d8-4370-b8ed-7020d28ae4e0/a37673a0-3b44-11f1-a2ba-f57fd97b4b05/file-6y3zli1mo4k6dwb.png?format=png\" data-orsrc=\"https://app-content.cdn.examgoal.net/image/6y3zli1mo4k6dwa/5d5b0056-40d8-4370-b8ed-7020d28ae4e0/a37673a0-3b44-11f1-a2ba-f57fd97b4b05/file-6y3zli1mo4k6dwb.png\" loading=\"lazy\" style=\"max-width:100%;height:auto;display:block;margin:0 auto;max-height:40vh;vertical-align:baseline\"></p>\n<p>दो सेलों के वोल्टेज और आंतरिक प्रतिरोध $\\varepsilon_1=1 \\mathrm{~V}, \\mathrm{r}_1=2 \\Omega$ और $\\varepsilon_2=2 \\mathrm{~V}, \\mathrm{r}_2=1 \\Omega$ हैं।</p>\n<p>$$ \\varepsilon_{\\mathrm{eq}}=\\frac{(1 \\times 1)+(2 \\times 2)}{2+1}=\\frac{1+4}{3}=\\frac{5}{3} \\mathrm{~V} $$</p>\n<p>समतुल्य आंतरिक प्रतिरोध है,</p>\n<p>$$ \\mathrm{r}_{\\mathrm{eq}}=\\frac{2 \\times 1}{2+1}=\\frac{2}{3} \\Omega $$</p>\n<p>बाह्य प्रतिरोध R से प्रवाहित होने वाली धारा I है :</p>\n<p>$$ I=\\frac{\\varepsilon_{\\mathrm{eq}}}{R+r_{\\mathrm{eq}}} $$</p>\n<p>$$\\Rightarrow $$ $$ 1=\\frac{5 / 3}{\\mathrm{R}+\\frac{2}{3}} \\Rightarrow \\mathrm{R}+\\frac{2}{3}=\\frac{5}{3} \\Rightarrow \\mathrm{R}=1 \\Omega $$</p>\n<p><b>स्थिति 2</b> : एक सेल की ध्रुवता उलट दी गई है</p>\n<p><img alt=\"JEE Main 2026 (Online) 6th April Evening Shift Physics - Current Electricity Question 26 Hindi Explanation 2\" src=\"https://app-content.cdn.examgoal.net/fly/@width/image/6y3zli1mo4k93zt/648328c6-f095-428f-abf1-53447a836305/ef3db690-3b44-11f1-a2ba-f57fd97b4b05/file-6y3zli1mo4k93zu.png?format=png\" data-orsrc=\"https://app-content.cdn.examgoal.net/image/6y3zli1mo4k93zt/648328c6-f095-428f-abf1-53447a836305/ef3db690-3b44-11f1-a2ba-f57fd97b4b05/file-6y3zli1mo4k93zu.png\" loading=\"lazy\" style=\"max-width:100%;height:auto;display:block;margin:0 auto;max-height:40vh;vertical-align:baseline\"></p>\n<p>यदि हम 1 V सेल को उल्टा कर दें, तो इसका विद्युत वाहक बल -1 V हो जाता है।</p>\n<p>संयोजन का समतुल्य विद्युत वाहक बल है,</p>\n<p>$$ \\varepsilon_{\\mathrm{eq}}^{\\prime}=\\frac{(-1 \\times 1)+(2 \\times 2)}{2+1}=\\frac{-1+4}{3}=\\frac{3}{3}=1 \\mathrm{~V} $$</p>\n<p>समतुल्य आंतरिक प्रतिरोध $\\mathrm{r}_{\\mathrm{eq}}$ अभी भी $\\frac{2}{3} \\Omega$ रहता है।</p>\n<p>इसलिए, बाह्य प्रतिरोध के पार नई धारा $\\mathrm{I}^{\\prime}$ है:</p>\n<p>$$ I^{\\prime}=\\frac{\\varepsilon_{\\mathrm{eq}}^{\\prime}}{R+r_{\\mathrm{eq}}}=\\frac{1}{1+\\frac{2}{3}}=\\frac{1}{5 / 3}=\\frac{3}{5} \\mathrm{~A} $$</p>\n<p>यह दिया गया है कि $\\mathrm{I}^{\\prime}=\\frac{\\alpha}{5}$ :</p>\n<p>$$ \\frac{3}{5}=\\frac{\\alpha}{5} \\Rightarrow \\alpha=3 $$</p>\n<p>इसलिए, $\\alpha$ का मान 3 है।</p>"
              }
            },
            "section": [
              "chapter",
              "paper"
            ],
            "subject": "physics",
            "timeAllotted": 144000,
            "topic": "electric-cell-or-battery",
            "type": "integer",
            "year": 2026,
            "isOutOfSyllabus": false,
            "isBonus": false,
            "tags": [],
            "yearKey": "jee-main-2026-online-6th-april-evening-shift",
            "bookmark": {
              "en": {
                "title": "JEE Main 2026 (Online) 6th April Evening Shift",
                "subTitle": "Current Electricity • Physics",
                "excerpt": "Two cells of emfs 1 V and 2 V and internal resistance $2 \\Omega$ and $1 \\Omega$, respectively connected in parallel, gave a current of 1 A through an external resistance. If the polarity of one cell is reversed, then value of current throug..."
              },
              "hi": {
                "title": "JEE Main 2026 (Online) 6th April Evening Shift",
                "subTitle": "Current Electricity • Physics",
                "excerpt": "पार्श्व क्रम में संयोजित क्रमशः emf 1 V तथा 2 V और आंतरिक प्रतिरोध $2 \\Omega$ तथा $1 \\Omega$ के दो सेलों ने एक बाह्य प्रतिरोध से होकर 1 A की धारा प्रदान की। यदि एक सेल की ध्रुवणता को विपरीत कर दिया जाए, तो बाह्य प्रतिरोध से होकर प्रवाहित धा..."
              }
            },
            "questionId": "mnsik8oh",
            "from": "pq"
          },
          {
            "question_id": "mnsik8o1",
            "chapter": "current-electricity",
            "chapterGroup": "electricity",
            "country": "in",
            "difficulty": "medium",
            "exam": "jee-main",
            "examGroup": "jee",
            "languages": [
              "en",
              "hi"
            ],
            "marks": 4,
            "negMarks": 1,
            "paperId": "jee-main-2026-online-6th-april-evening-shift",
            "paperTitle": "JEE Main 2026 (Online) 6th April Evening Shift",
            "permalink": "pa-moving-coil-of-galvanometer-when-shunted-with-2-omega-jee-main-physics-units-and-measurements-vhpzundf8hu0qsmt",
            "question": {
              "en": {
                "comprehension": null,
                "direction": null,
                "content": "<p>A moving coil of galvanometer when shunted with $2 \\Omega$ resistance gives a full scale deflection for a current of 500 mA . When a resistance of $470 \\Omega$ is connected in series it gives a full scale deflection for 10 V potential applied on it. The value of resistance of galvanometer coil is $\\_\\_\\_\\_$ $\\Omega$.</p>",
                "options": [],
                "explanation": "<p>When a galvanometer of resistance $G$ is shunted with resistance $S$, the total current I splits. The current through the galvanometer is $\\mathrm{I}_{\\mathrm{g}}$.</p>\n<p><img alt=\"JEE Main 2026 (Online) 6th April Evening Shift Physics - Current Electricity Question 27 English Explanation 1\" src=\"https://app-content.cdn.examgoal.net/fly/@width/image/6y3zli1mo4juqgd/5f2f2ce0-6446-4bcc-a968-bcf3d5da431a/5f7421d0-3b43-11f1-a2ba-f57fd97b4b05/file-6y3zli1mo4juqge.webp?format=webp\" data-orsrc=\"https://app-content.cdn.examgoal.net/image/6y3zli1mo4juqgd/5f2f2ce0-6446-4bcc-a968-bcf3d5da431a/5f7421d0-3b43-11f1-a2ba-f57fd97b4b05/file-6y3zli1mo4juqge.webp\" loading=\"lazy\" style=\"max-width:100%;height:auto;display:block;margin:0 auto;max-height:40vh;vertical-align:baseline\"></p>\n<p>The potential across the galvanometer and shunt is equal:</p>\n<p>$$ \\mathrm{I}_{\\mathrm{g}} \\mathrm{G}=\\left(\\mathrm{I}-\\mathrm{I}_{\\mathrm{g}}\\right) \\mathrm{S} $$</p>\n<p>The resistance of shunt is $\\mathrm{S}=2 \\Omega$ and the current to measure with full deflection is $\\mathrm{I}=500 \\mathrm{~mA}=0.5 \\mathrm{~A}$</p>\n<p>$$ I_g G=\\left(0.5-I_g\\right) \\times 2 $$</p>\n<p>$$\\Rightarrow $$ $\\mathrm{I}_{\\mathrm{g}} \\mathrm{G}=1-2 \\mathrm{I}_{\\mathrm{g}}$</p>\n<p>$$ I_g(G+2)=1 \\Rightarrow I_g=\\frac{1}{G+2} \\ldots (i)$$</p>\n<p>When a resistance R is connected in series, the total potential V is :</p>\n<p><img alt=\"JEE Main 2026 (Online) 6th April Evening Shift Physics - Current Electricity Question 27 English Explanation 2\" src=\"https://app-content.cdn.examgoal.net/fly/@width/image/6y3zli1mo4jy72v/59e47190-f627-4180-8914-a18a24527a44/bfb93670-3b43-11f1-a2ba-f57fd97b4b05/file-6y3zli1mo4jy72w.png?format=png\" data-orsrc=\"https://app-content.cdn.examgoal.net/image/6y3zli1mo4jy72v/59e47190-f627-4180-8914-a18a24527a44/bfb93670-3b43-11f1-a2ba-f57fd97b4b05/file-6y3zli1mo4jy72w.png\" loading=\"lazy\" style=\"max-width:100%;height:auto;display:block;margin:0 auto;max-height:40vh;vertical-align:baseline\"></p>\n<p>$$ V=I_g(G+R) $$</p>\n<p>The resistance added in series is given as $\\mathrm{R}=470 \\Omega$ and $\\mathrm{V}=10 \\mathrm{~V}$ :</p>\n<p>$$ 10=I_g(G+470) \\Rightarrow I_g=\\frac{10}{G+470} \\ldots (ii)$$</p>\n<p>Since the full-scale deflection current $\\mathrm{I}_{\\mathrm{g}}$ is constant for the galvanometer,</p>\n<p>$$ \\frac{1}{G+2}=\\frac{10}{G+470} $$</p>\n<p>$$\\Rightarrow $$ $\\mathrm{G}+470=10(\\mathrm{G}+2)$</p>\n<p>$$\\Rightarrow $$ $\\mathrm{G}+470=10 \\mathrm{G}+20$</p>\n<p>$$\\Rightarrow $$ $470-20=10 \\mathrm{G}-\\mathrm{G}$</p>\n<p>$$\\Rightarrow $$ $450=9 \\mathrm{G}$</p>\n<p>$$\\Rightarrow $$ $$ \\mathrm{G}=\\frac{450}{9}=50 \\Omega $$</p>\n<p>Therefore, the value of resistance of the galvanometer coil is $50 \\Omega$.</p>"
              },
              "hi": {
                "direction": null,
                "comprehension": null,
                "content": "<p>$2 \\Omega$ के प्रतिरोध के साथ पार्श्वपथन (शंट) करने पर गैल्वेनोमापी की एक चल कुण्डली 500 mA की धारा के लिए पूर्ण-मापांक विक्षेपण देती है। जब श्रेणी क्रम में $470 \\Omega$ का एक प्रतिरोधक जोड़ा जाता है तो यह इस पर अनुप्रयुक्त 10 V के विभव के लिए पूर्ण-मापांक विक्षेपण देती है। गैल्वेनोमापी की कुण्डली के प्रतिरोध का मान $\\_\\_\\_\\_$ $\\Omega$ है।</p>",
                "options": [],
                "explanation": "<p>जब $G$ प्रतिरोध वाले एक गैल्वेनोमीटर को $S$ प्रतिरोध के साथ शंट किया जाता है, तो कुल धारा I विभाजित हो जाती है। गैल्वेनोमीटर से प्रवाहित होने वाली धारा $\\mathrm{I}_{\\mathrm{g}}$ है।</p>\n<p><img alt=\"JEE Main 2026 (Online) 6th April Evening Shift Physics - Current Electricity Question 27 Hindi Explanation 1\" src=\"https://app-content.cdn.examgoal.net/fly/@width/image/6y3zli1mo4juqgd/5f2f2ce0-6446-4bcc-a968-bcf3d5da431a/5f7421d0-3b43-11f1-a2ba-f57fd97b4b05/file-6y3zli1mo4juqge.webp?format=webp\" data-orsrc=\"https://app-content.cdn.examgoal.net/image/6y3zli1mo4juqgd/5f2f2ce0-6446-4bcc-a968-bcf3d5da431a/5f7421d0-3b43-11f1-a2ba-f57fd97b4b05/file-6y3zli1mo4juqge.webp\" loading=\"lazy\" style=\"max-width:100%;height:auto;display:block;margin:0 auto;max-height:40vh;vertical-align:baseline\"></p>\n<p>गैल्वेनोमीटर और शंट के सिरों पर विभव (potential) समान होता है:</p>\n<p>$$ \\mathrm{I}_{\\mathrm{g}} \\mathrm{G}=\\left(\\mathrm{I}-\\mathrm{I}_{\\mathrm{g}}\\right) \\mathrm{S} $$</p>\n<p>शंट का प्रतिरोध $\\mathrm{S}=2 \\Omega$ है और पूर्ण पैमाने पर विक्षेप (full deflection) के साथ मापी जाने वाली धारा $\\mathrm{I}=500 \\mathrm{~mA}=0.5 \\mathrm{~A}$ है</p>\n<p>$$ I_g G=\\left(0.5-I_g\\right) \\times 2 $$</p>\n<p>$$\\Rightarrow $$ $\\mathrm{I}_{\\mathrm{g}} \\mathrm{G}=1-2 \\mathrm{I}_{\\mathrm{g}}$</p>\n<p>$$ I_g(G+2)=1 \\Rightarrow I_g=\\frac{1}{G+2} \\ldots (i)$$</p>\n<p>जब एक प्रतिरोध R को श्रेणीक्रम में जोड़ा जाता है, तो कुल विभव V होता है:</p>\n<p><img alt=\"JEE Main 2026 (Online) 6th April Evening Shift Physics - Current Electricity Question 27 Hindi Explanation 2\" src=\"https://app-content.cdn.examgoal.net/fly/@width/image/6y3zli1mo4jy72v/59e47190-f627-4180-8914-a18a24527a44/bfb93670-3b43-11f1-a2ba-f57fd97b4b05/file-6y3zli1mo4jy72w.png?format=png\" data-orsrc=\"https://app-content.cdn.examgoal.net/image/6y3zli1mo4jy72v/59e47190-f627-4180-8914-a18a24527a44/bfb93670-3b43-11f1-a2ba-f57fd97b4b05/file-6y3zli1mo4jy72w.png\" loading=\"lazy\" style=\"max-width:100%;height:auto;display:block;margin:0 auto;max-height:40vh;vertical-align:baseline\"></p>\n<p>$$ V=I_g(G+R) $$</p>\n<p>श्रेणीक्रम में जोड़ा गया प्रतिरोध $\\mathrm{R}=470 \\Omega$ और $\\mathrm{V}=10 \\mathrm{~V}$ दिया गया है:</p>\n<p>$$ 10=I_g(G+470) \\Rightarrow I_g=\\frac{10}{G+470} \\ldots (ii)$$</p>\n<p>चूँकि गैल्वेनोमीटर के लिए पूर्ण पैमाने पर विक्षेप धारा $\\mathrm{I}_{\\mathrm{g}}$ नियत (constant) होती है,</p>\n<p>$$ \\frac{1}{G+2}=\\frac{10}{G+470} $$</p>\n<p>$$\\Rightarrow $$ $\\mathrm{G}+470=10(\\mathrm{G}+2)$</p>\n<p>$$\\Rightarrow $$ $\\mathrm{G}+470=10 \\mathrm{G}+20$</p>\n<p>$$\\Rightarrow $$ $470-20=10 \\mathrm{G}-\\mathrm{G}$</p>\n<p>$$\\Rightarrow $$ $450=9 \\mathrm{G}$</p>\n<p>$$\\Rightarrow $$ $$ \\mathrm{G}=\\frac{450}{9}=50 \\Omega $$</p>\n<p>इसलिए, गैल्वेनोमीटर कुंडली के प्रतिरोध का मान $50 \\Omega$ है।</p>"
              }
            },
            "section": [
              "chapter",
              "paper"
            ],
            "subject": "physics",
            "timeAllotted": 144000,
            "topic": "galvanometer-voltmeter-and-ammeter",
            "type": "integer",
            "year": 2026,
            "isOutOfSyllabus": false,
            "isBonus": false,
            "tags": [],
            "yearKey": "jee-main-2026-online-6th-april-evening-shift",
            "bookmark": {
              "en": {
                "title": "JEE Main 2026 (Online) 6th April Evening Shift",
                "subTitle": "Current Electricity • Physics",
                "excerpt": "A moving coil of galvanometer when shunted with $2 \\Omega$ resistance gives a full scale deflection for a current of 500 mA . When a resistance of $470 \\Omega$ is connected in series it gives a full scale deflection for 10 V potential appli..."
              },
              "hi": {
                "title": "JEE Main 2026 (Online) 6th April Evening Shift",
                "subTitle": "Current Electricity • Physics",
                "excerpt": "$2 \\Omega$ के प्रतिरोध के साथ पार्श्वपथन (शंट) करने पर गैल्वेनोमापी की एक चल कुण्डली 500 mA की धारा के लिए पूर्ण-मापांक विक्षेपण देती है। जब श्रेणी क्रम में $470 \\Omega$ का एक प्रतिरोधक जोड़ा जाता है तो यह इस पर अनुप्रयुक्त 10 V के विभव के ..."
              }
            },
            "questionId": "mnsik8o1",
            "from": "pq"
          },
          {
            "question_id": "mnsik8nk",
            "chapter": "dual-nature-of-radiation",
            "chapterGroup": "modern-physics",
            "country": "in",
            "difficulty": "easy",
            "exam": "jee-main",
            "examGroup": "jee",
            "languages": [
              "en",
              "hi"
            ],
            "marks": 4,
            "negMarks": 1,
            "paperId": "jee-main-2026-online-6th-april-evening-shift",
            "paperTitle": "JEE Main 2026 (Online) 6th April Evening Shift",
            "permalink": "pthe-de-broglie-wavelength-for-an-electron-accelerated-thr-jee-main-physics-units-and-measurements-n8x0tck8t2voguuo",
            "question": {
              "en": {
                "comprehension": null,
                "direction": null,
                "content": "<p>The de Broglie wavelength for an electron accelerated through the potential difference of $V_1$ volt is $\\lambda_1$. When the potential difference is changed to $V_2$ volt, the associated de Broglie wavelength is increased by $50 \\%$. If $\\left(V_1 / V_2\\right)=(9 / \\alpha)$, then the value of $\\alpha$ is $\\_\\_\\_\\_$.</p>",
                "options": [],
                "explanation": "<p>The de Broglie wavelength $\\lambda$ is given by:</p>\n<p>$$ \\lambda=\\frac{\\mathrm{h}}{\\mathrm{p}} $$</p>\n<p>Where h is Planck's constant and p is the momentum.</p>\n<p>The kinetic energy ( $K$ ) of an electron accelerated through a potential $V$ is $K=e V=\\frac{p^2}{2 m}$</p>\n<p>$$ \\mathrm{p}=\\sqrt{2 \\mathrm{meV}} $$</p>\n<p>Substituting p into the wavelength formula:</p>\n<p>$$ \\lambda=\\frac{\\mathrm{h}}{\\sqrt{2 \\mathrm{meV}}} $$</p>\n<p>For a given particle (electron), the wavelength is inversely proportional to the square root of the potential,</p>\n<p>$$ \\lambda \\propto \\frac{1}{\\sqrt{V}} $$</p>\n<p>So, the ratio of wavelengths in two cases is,</p>\n<p>$$ \\frac{\\lambda_2}{\\lambda_1}=\\sqrt{\\frac{V_1}{V_2}} $$</p>\n<p>The initial wavelength is $\\lambda_1$.</p>\n<p>The final wavelength is $\\lambda_2=\\lambda_1+50 \\%$ of $\\lambda_1=1.5 \\lambda_1=\\frac{3}{2} \\lambda_1$.</p>\n<p>Substituting these into the ratio :</p>\n<p>$$ \\frac{\\frac{3}{2} \\lambda_1}{\\lambda_1}=\\sqrt{\\frac{V_1}{V_2}} $$</p>\n<p>$$\\Rightarrow $$ $\\frac{3}{2}=\\sqrt{\\frac{V_1}{V_2}}$</p>\n<p>$$\\Rightarrow $$ $\\left(\\frac{3}{2}\\right)^2=\\frac{V_1}{V_2}$</p>\n<p>$$\\Rightarrow $$ $$ \\frac{\\mathrm{V}_1}{\\mathrm{~V}_2}=\\frac{9}{4}=\\frac{9}{\\alpha} \\Rightarrow \\alpha=4 $$</p>\n<p>Therefore, the value of $\\alpha$ is 4 .</p>"
              },
              "hi": {
                "comprehension": null,
                "direction": null,
                "content": "<p>$V_1$ वोल्ट के विभवांतर से त्वरित एक इलेक्ट्रॉन की दे ब्रॉग्ली तरंगदैर्घ्य $\\lambda_1$ है। जब विभवांतर को बदलकर $V_2$ वोल्ट कर दिया जाता है, तो संबद्ध दे ब्रॉग्ली तरंगदैर्घ्य में $50 \\%$ की वृद्धि हो जाती है। यदि $\\left(V_1 / V_2\\right)=(9 / \\alpha)$ है, तो $\\alpha$ का मान $\\_\\_\\_\\_$ है।</p>",
                "options": [],
                "explanation": "<p>दे ब्रॉग्ली तरंगदैर्घ्य $\\lambda$ को निम्न द्वारा दिया जाता है:</p>\n<p>$$ \\lambda=\\frac{\\mathrm{h}}{\\mathrm{p}} $$</p>\n<p>जहाँ h प्लांक नियतांक है और p संवेग है।</p>\n<p>विभव $V$ द्वारा त्वरित किसी इलेक्ट्रॉन की गतिज ऊर्जा ( $K$ ), $K=e V=\\frac{p^2}{2 m}$ होती है</p>\n<p>$$ \\mathrm{p}=\\sqrt{2 \\mathrm{meV}} $$</p>\n<p>तरंगदैर्घ्य के सूत्र में p का मान रखने पर:</p>\n<p>$$ \\lambda=\\frac{\\mathrm{h}}{\\sqrt{2 \\mathrm{meV}}} $$</p>\n<p>दिए गए कण (इलेक्ट्रॉन) के लिए, तरंगदैर्घ्य विभव के वर्गमूल के व्युत्क्रमानुपाती होती है,</p>\n<p>$$ \\lambda \\propto \\frac{1}{\\sqrt{V}} $$</p>\n<p>अतः, दोनों स्थितियों में तरंगदैर्घ्य का अनुपात है,</p>\n<p>$$ \\frac{\\lambda_2}{\\lambda_1}=\\sqrt{\\frac{V_1}{V_2}} $$</p>\n<p>प्रारंभिक तरंगदैर्घ्य $\\lambda_1$ है।</p>\n<p>अंतिम तरंगदैर्घ्य $\\lambda_2=\\lambda_1+ \\lambda_1$ का $50 \\% =1.5 \\lambda_1=\\frac{3}{2} \\lambda_1$ है।</p>\n<p>अनुपात में यह मान रखने पर :</p>\n<p>$$ \\frac{\\frac{3}{2} \\lambda_1}{\\lambda_1}=\\sqrt{\\frac{V_1}{V_2}} $$</p>\n<p>$$\\Rightarrow $$ $\\frac{3}{2}=\\sqrt{\\frac{V_1}{V_2}}$</p>\n<p>$$\\Rightarrow $$ $\\left(\\frac{3}{2}\\right)^2=\\frac{V_1}{V_2}$</p>\n<p>$$\\Rightarrow $$ $$ \\frac{\\mathrm{V}_1}{\\mathrm{~V}_2}=\\frac{9}{4}=\\frac{9}{\\alpha} \\Rightarrow \\alpha=4 $$</p>\n<p>अतः, $\\alpha$ का मान 4 है।</p>"
              }
            },
            "section": [
              "chapter",
              "paper"
            ],
            "subject": "physics",
            "timeAllotted": 144000,
            "topic": "matter-waves-davisson-and-germer-experiment",
            "type": "integer",
            "year": 2026,
            "isOutOfSyllabus": false,
            "isBonus": false,
            "tags": [],
            "yearKey": "jee-main-2026-online-6th-april-evening-shift",
            "bookmark": {
              "en": {
                "title": "JEE Main 2026 (Online) 6th April Evening Shift",
                "subTitle": "Dual Nature of Radiation • Physics",
                "excerpt": "The de Broglie wavelength for an electron accelerated through the potential difference of $V_1$ volt is $\\lambda_1$. When the potential difference is changed to $V_2$ volt, the associated de Broglie wavelength is increased by $50 \\%$. If $\\..."
              },
              "hi": {
                "title": "JEE Main 2026 (Online) 6th April Evening Shift",
                "subTitle": "Dual Nature of Radiation • Physics",
                "excerpt": "$V_1$ वोल्ट के विभवांतर से त्वरित एक इलेक्ट्रॉन की दे ब्रॉग्ली तरंगदैर्घ्य $\\lambda_1$ है। जब विभवांतर को बदलकर $V_2$ वोल्ट कर दिया जाता है, तो संबद्ध दे ब्रॉग्ली तरंगदैर्घ्य में $50 \\%$ की वृद्धि हो जाती है। यदि $\\left(V_1 / V_2\\right)=(9 ..."
              }
            },
            "questionId": "mnsik8nk",
            "from": "pq"
          },
          {
            "question_id": "mnsik8n0",
            "chapter": "laws-of-motion",
            "chapterGroup": "mechanics",
            "country": "in",
            "difficulty": "medium",
            "exam": "jee-main",
            "examGroup": "jee",
            "languages": [
              "en",
              "hi"
            ],
            "marks": 4,
            "negMarks": 1,
            "paperId": "jee-main-2026-online-6th-april-evening-shift",
            "paperTitle": "JEE Main 2026 (Online) 6th April Evening Shift",
            "permalink": "pa-block-takes-t-time-to-slide-down-a-plane-inclined-at-jee-main-physics-units-and-measurements-ufqfv3uodqelkwpy",
            "question": {
              "en": {
                "comprehension": null,
                "direction": null,
                "content": "<p>A block takes $t$ time to slide down a plane inclined at $45^{\\circ}$ to the horizontal. If the surface is made smooth (frictionless), the block takes time $\\frac{t}{2}$ to slide down the plane. The coefficient of friction between the block and the inclined plane is $\\left(\\frac{\\alpha}{100}\\right)$. The value of $\\alpha$ is $\\_\\_\\_\\_$ .</p>",
                "options": [],
                "explanation": "<p>When a block of mass $m$ is placed on a plane inclined at an angle $\\theta$ :</p>\n<p><img alt=\"JEE Main 2026 (Online) 6th April Evening Shift Physics - Laws of Motion Question 17 English Explanation\" src=\"https://app-content.cdn.examgoal.net/fly/@width/image/6y3zli1mo4jl23l/580cd355-327e-4414-9bc3-dc52c8221086/525b9510-3b42-11f1-a2ba-f57fd97b4b05/file-6y3zli1mo4jl23m.webp?format=webp\" data-orsrc=\"https://app-content.cdn.examgoal.net/image/6y3zli1mo4jl23l/580cd355-327e-4414-9bc3-dc52c8221086/525b9510-3b42-11f1-a2ba-f57fd97b4b05/file-6y3zli1mo4jl23m.webp\" loading=\"lazy\" style=\"max-width:100%;height:auto;display:block;margin:0 auto;max-height:40vh;vertical-align:baseline\"></p>\n<p>Case 1: Rough Surface</p>\n<p>The forces acting along the plane are the component of gravity ( $\\mathrm{mg} \\sin \\theta$ ) acting downwards and the kinetic friction ( $\\mathrm{f}_{\\mathrm{k}}=\\mu \\mathrm{N}=\\mu \\mathrm{mg} \\cos \\theta$ ) acting upwards.</p>\n<p>The net force acting along the inclined surface is $\\mathrm{F}_{\\text {net }}=\\mathrm{mg} \\sin \\theta-\\mu \\mathrm{mg} \\cos \\theta$</p>\n<p>Using Newton's second law of motion $\\mathrm{F}=\\mathrm{ma}$, the acceleration of block on rough surface is,</p>\n<p>$$ \\mathrm{a}_{\\text {rough }}=\\mathrm{g}(\\sin \\theta-\\mu \\cos \\theta) $$</p>\n<p>Case 2: Smooth Surface</p>\n<p>Friction is zero ( $\\mu=0$ ).</p>\n<p>The net force acting along the inclined surface is $\\mathrm{F}_{\\text {net }}=\\mathrm{mg} \\sin \\theta$</p>\n<p>So, the acceleration of block on smooth surface is,</p>\n<p>$$ \\mathrm{a}_{\\text {smooth }}=\\frac{\\mathrm{mg} \\sin \\theta}{\\mathrm{~m}}=\\mathrm{g} \\sin \\theta $$</p>\n<p>The block starts from rest ( $\\mathrm{u}=0$ ) and slides a distance s .</p>\n<p>Using the kinematic equation $\\mathrm{s}=\\mathrm{ut}+\\frac{1}{2} \\mathrm{at}^2:$</p>\n<p>$$ s=\\frac{1}{2} a t^2 \\Rightarrow t=\\sqrt{\\frac{2 s}{a}} $$</p>\n<p>For a constant distance s , the relationship is $\\mathrm{t} \\propto \\frac{1}{\\sqrt{\\mathrm{a}}}$, or a $\\propto \\frac{1}{\\mathrm{t}^2}$.</p>\n<p>The angle of inclination is $\\theta=45^{\\circ}$.</p>\n<p>The time taken on rough surface is $\\mathrm{t}_{\\text {rough }}=\\mathrm{t}$.</p>\n<p>The time taken on smooth surface is $t_{\\text {smooth }}=\\frac{t}{2}$.</p>\n<p>So, the ratio of accelerations is;</p>\n<p>$$ \\frac{\\mathrm{a}_{\\text {smooth }}}{\\mathrm{a}_{\\text {rough }}}=\\left(\\frac{\\mathrm{t}_{\\text {rough }}}{\\mathrm{t}_{\\text {smooth }}}\\right)^2=\\left(\\frac{\\mathrm{t}}{\\mathrm{t} / 2}\\right)^2=(2)^2=4 $$</p>\n<p>Substituting the acceleration formulas into the ratio :</p>\n<p>$$ \\frac{\\mathrm{g} \\sin 45^{\\circ}}{\\mathrm{g}\\left(\\sin 45^{\\circ}-\\mu \\cos 45^{\\circ}\\right)}=4 $$</p>\n<p>$$\\Rightarrow $$ $\\frac{1 / \\sqrt{2}}{\\left(\\frac{1}{\\sqrt{2}}-\\mu\\left(\\frac{1}{\\sqrt{2}}\\right)\\right)}=4$</p>\n<p>$$\\Rightarrow $$ $\\frac{1}{1-\\mu}=4$</p>\n<p>$$\\Rightarrow $$ $1=4-4 \\mu$</p>\n<p>$$\\Rightarrow $$ $4 \\mu=3 \\Rightarrow \\mu=0.75=\\frac{75}{100}$</p>\n<p>$$\\Rightarrow $$ $\\frac{75}{100}=\\frac{\\alpha}{100} \\Rightarrow \\alpha=75$</p>\n<p>Therefore, the value of $\\alpha$ is 75 .</p>"
              },
              "hi": {
                "direction": null,
                "comprehension": null,
                "content": "<p>क्षैतिज से $45^{\\circ}$ पर आनत एक तल से नीचे फिसलने में एक गुटका $t$ समय लेता है। यदि पृष्ठ को चिकना (घर्षणरहित) बना दिया जाये, तो गुटका तल से नीचे फिसलने में $\\frac{t}{2}$ समय लेता है। गुटके तथा आनत तल के मध्य घर्षण गुणांक $\\left(\\frac{\\alpha}{100}\\right)$ है। $\\alpha$ का मान</p>\n<p>$\\_\\_\\_\\_$ है।</p>",
                "options": [],
                "explanation": "<p>जब $m$ द्रव्यमान के एक गुटके को $\\theta$ कोण पर झुके हुए आनत तल पर रखा जाता है:</p>\n<p><img alt=\"JEE Main 2026 (Online) 6th April Evening Shift Physics - Laws of Motion Question 17 Hindi Explanation\" src=\"https://app-content.cdn.examgoal.net/fly/@width/image/6y3zli1mo4jl23l/580cd355-327e-4414-9bc3-dc52c8221086/525b9510-3b42-11f1-a2ba-f57fd97b4b05/file-6y3zli1mo4jl23m.webp?format=webp\" data-orsrc=\"https://app-content.cdn.examgoal.net/image/6y3zli1mo4jl23l/580cd355-327e-4414-9bc3-dc52c8221086/525b9510-3b42-11f1-a2ba-f57fd97b4b05/file-6y3zli1mo4jl23m.webp\" loading=\"lazy\" style=\"max-width:100%;height:auto;display:block;margin:0 auto;max-height:40vh;vertical-align:baseline\"></p>\n<p>स्थिति 1: खुरदरा पृष्ठ</p>\n<p>तल के अनुदिश कार्य करने वाले बल, नीचे की ओर कार्य करने वाले गुरुत्व का घटक ( $\\mathrm{mg} \\sin \\theta$ ) और ऊपर की ओर कार्य करने वाले गतिज घर्षण ( $\\mathrm{f}_{\\mathrm{k}}=\\mu \\mathrm{N}=\\mu \\mathrm{mg} \\cos \\theta$ ) हैं।</p>\n<p>आनत तल के अनुदिश कार्य करने वाला कुल (नेट) बल $\\mathrm{F}_{\\text {net }}=\\mathrm{mg} \\sin \\theta-\\mu \\mathrm{mg} \\cos \\theta$ है</p>\n<p>न्यूटन की गति के द्वितीय नियम $\\mathrm{F}=\\mathrm{ma}$ का उपयोग करने पर, खुरदरे पृष्ठ पर गुटके का त्वरण है,</p>\n<p>$$ \\mathrm{a}_{\\text {rough }}=\\mathrm{g}(\\sin \\theta-\\mu \\cos \\theta) $$</p>\n<p>स्थिति 2: चिकना पृष्ठ</p>\n<p>घर्षण शून्य है ( $\\mu=0$ )।</p>\n<p>आनत तल के अनुदिश कार्य करने वाला कुल (नेट) बल $\\mathrm{F}_{\\text {net }}=\\mathrm{mg} \\sin \\theta$ है</p>\n<p>अतः, चिकने पृष्ठ पर गुटके का त्वरण है,</p>\n<p>$$ \\mathrm{a}_{\\text {smooth }}=\\frac{\\mathrm{mg} \\sin \\theta}{\\mathrm{~m}}=\\mathrm{g} \\sin \\theta $$</p>\n<p>गुटका विरामावस्था ( $\\mathrm{u}=0$ ) से प्रारंभ होता है और s दूरी तक फिसलता है।</p>\n<p>गति के समीकरण $\\mathrm{s}=\\mathrm{ut}+\\frac{1}{2} \\mathrm{at}^2$ का उपयोग करने पर:</p>\n<p>$$ s=\\frac{1}{2} a t^2 \\Rightarrow t=\\sqrt{\\frac{2 s}{a}} $$</p>\n<p>एक नियत दूरी s के लिए, संबंध $\\mathrm{t} \\propto \\frac{1}{\\sqrt{\\mathrm{a}}}$, या a $\\propto \\frac{1}{\\mathrm{t}^2}$ है।</p>\n<p>आनत कोण $\\theta=45^{\\circ}$ है।</p>\n<p>खुरदरे पृष्ठ पर लिया गया समय $\\mathrm{t}_{\\text {rough }}=\\mathrm{t}$ है।</p>\n<p>चिकने पृष्ठ पर लिया गया समय $t_{\\text {smooth }}=\\frac{t}{2}$ है।</p>\n<p>अतः त्वरणों का अनुपात है;</p>\n<p>$$ \\frac{\\mathrm{a}_{\\text {smooth }}}{\\mathrm{a}_{\\text {rough }}}=\\left(\\frac{\\mathrm{t}_{\\text {rough }}}{\\mathrm{t}_{\\text {smooth }}}\\right)^2=\\left(\\frac{\\mathrm{t}}{\\mathrm{t} / 2}\\right)^2=(2)^2=4 $$</p>\n<p>अनुपात में त्वरण के सूत्रों को प्रतिस्थापित करने पर :</p>\n<p>$$ \\frac{\\mathrm{g} \\sin 45^{\\circ}}{\\mathrm{g}\\left(\\sin 45^{\\circ}-\\mu \\cos 45^{\\circ}\\right)}=4 $$</p>\n<p>$$\\Rightarrow $$ $\\frac{1 / \\sqrt{2}}{\\left(\\frac{1}{\\sqrt{2}}-\\mu\\left(\\frac{1}{\\sqrt{2}}\\right)\\right)}=4$</p>\n<p>$$\\Rightarrow $$ $\\frac{1}{1-\\mu}=4$</p>\n<p>$$\\Rightarrow $$ $1=4-4 \\mu$</p>\n<p>$$\\Rightarrow $$ $4 \\mu=3 \\Rightarrow \\mu=0.75=\\frac{75}{100}$</p>\n<p>$$\\Rightarrow $$ $\\frac{75}{100}=\\frac{\\alpha}{100} \\Rightarrow \\alpha=75$</p>\n<p>इसलिए, $\\alpha$ का मान 75 है।</p>"
              }
            },
            "section": [
              "chapter",
              "paper"
            ],
            "subject": "physics",
            "timeAllotted": 144000,
            "topic": "friction-force",
            "type": "integer",
            "year": 2026,
            "isOutOfSyllabus": false,
            "isBonus": false,
            "tags": [],
            "yearKey": "jee-main-2026-online-6th-april-evening-shift",
            "bookmark": {
              "en": {
                "title": "JEE Main 2026 (Online) 6th April Evening Shift",
                "subTitle": "Laws of Motion • Physics",
                "excerpt": "A block takes $t$ time to slide down a plane inclined at $45^{\\circ}$ to the horizontal. If the surface is made smooth (frictionless), the block takes time $\\frac{t}{2}$ to slide down the plane. The coefficient of friction between the block..."
              },
              "hi": {
                "title": "JEE Main 2026 (Online) 6th April Evening Shift",
                "subTitle": "Laws of Motion • Physics",
                "excerpt": "क्षैतिज से $45^{\\circ}$ पर आनत एक तल से नीचे फिसलने में एक गुटका $t$ समय लेता है। यदि पृष्ठ को चिकना (घर्षणरहित) बना दिया जाये, तो गुटका तल से नीचे फिसलने में $\\frac{t}{2}$ समय लेता है। गुटके तथा आनत तल के मध्य घर्षण गुणांक $\\left(\\frac{\\al..."
              }
            },
            "questionId": "mnsik8n0",
            "from": "pq"
          }
        ],
        "instructions": null
      },
      {
        "id": "df7d166d-fb5a-4b5f-bbaf-93fca94ad45c",
        "title": "CHEMISTRY : SECTION A",
        "description": null,
        "maxMarks": 80,
        "maxNegMarks": 20,
        "timeAllotted": 2880000,
        "totalQuestions": 20,
        "optional": [],
        "questions": [
          {
            "question_id": "mnsik98y",
            "chapter": "p-block-elements",
            "chapterGroup": "inorganic-chemistry",
            "country": "in",
            "difficulty": "medium",
            "exam": "jee-main",
            "examGroup": "jee",
            "languages": [
              "en",
              "hi"
            ],
            "marks": 4,
            "negMarks": 1,
            "paperId": "jee-main-2026-online-6th-april-evening-shift",
            "paperTitle": "JEE Main 2026 (Online) 6th April Evening Shift",
            "permalink": "ptreatment-of-a-gas--x--with-a-freshly-prepared-ferrou-jee-main-chemistry-some-basic-concepts-of-chemistry-wl7ieklkfrurpkxe",
            "question": {
              "en": {
                "comprehension": null,
                "direction": null,
                "content": "<p>Treatment of a gas ' $X$ ' with a freshly prepared ferrous sulphate solution gives a compound ' $Y$ ' as a brown ring. The compounds X and Y are:</p>\n",
                "options": [
                  {
                    "identifier": "A",
                    "content": "<p>$$ \\mathrm{NO} \\text { and }[\\mathrm{Fe}(\\mathrm{NO})] \\mathrm{SO}_4 $$</p>"
                  },
                  {
                    "identifier": "B",
                    "content": "<p>$\\mathrm{NO}_2$ and $\\left[\\mathrm{Fe}\\left(\\mathrm{NO}_2\\right)\\right] \\mathrm{SO}_4$</p>\n"
                  },
                  {
                    "identifier": "C",
                    "content": "<p>$\\mathrm{N}_2 \\mathrm{O}$ and $\\left[\\mathrm{Fe}\\left(\\mathrm{N}_2 \\mathrm{O}\\right)\\right] \\mathrm{SO}_4$</p>\n"
                  },
                  {
                    "identifier": "D",
                    "content": "<p>$\\mathrm{N}_2 \\mathrm{O}_4$ and $\\left[\\mathrm{Fe}\\left(\\mathrm{N}_2 \\mathrm{O}_4\\right)\\right] \\mathrm{SO}_4$</p>"
                  }
                ],
                "explanation": "<p>The reaction described is the well-known <strong>brown ring test</strong>, which is a confirmatory test for nitrate ions ($NO_3^-$). Let's understand the chemistry behind it.</p>\n<ol>\n<li><p><strong>Understanding the Reactants:</strong></p>\n<ul>\n<li><p>The test uses a freshly prepared solution of ferrous sulphate ($FeSO_4$). It needs to be fresh because the ferrous ion ($Fe^{2+}$) can be easily oxidized to ferric ion ($Fe^{3+}$) by the oxygen in the air.</p></li>\n<li><p>The question mentions a gas 'X' is treated with this solution. In a standard brown ring test, this gas is produced <em>in situ</em> (within the reaction mixture). Let's see how.</p></li></ul></li>\n<li><p><strong>Formation of Gas 'X':</strong></p>\n<p>The test is for nitrate ions ($NO_3^-$). In an acidic medium (usually provided by adding concentrated $H_2SO_4$), the nitrate ion oxidizes the ferrous ion ($Fe^{2+}$) to ferric ion ($Fe^{3+}$), and in the process, the nitrate ion itself gets reduced to nitric oxide ($NO$).</p>\n<p>The balanced ionic equation is:</p>\n<p>$$NO_3^- + 3Fe^{2+} + 4H^+ \\longrightarrow NO + 3Fe^{3+} + 2H_2O$$</p>\n<p>So, the gas 'X' that is formed is <strong>nitric oxide, $NO$</strong>.</p></li>\n<li><p><strong>Formation of the Brown Ring (Compound 'Y'):</strong></p>\n<p>The nitric oxide ($NO$) gas produced then reacts with the excess ferrous ions ($Fe^{2+}$) present in the solution to form a coordination complex. This complex has a characteristic brown colour.</p>\n<p>The reaction is:</p>\n<p>$$[Fe(H_2O)_6]^{2+} + NO \\longrightarrow [Fe(H_2O)_5(NO)]^{2+} + H_2O$$</p>\n<p>This brown-coloured complex is <strong>pentaaquanitrosyliron(II) ion</strong>. The complete compound 'Y' is pentaaquanitrosyliron(II) sulphate, with the formula $[Fe(H_2O)_5(NO)]SO_4$.</p>\n<p>For simplicity in the options, the water ligands are often omitted, and the compound is written as $[Fe(NO)]SO_4$.</p></li>\n</ol>\n<p><strong>Conclusion:</strong></p>\n<ul>\n<li><p>The gas 'X' is nitric oxide, $NO$.</p></li>\n<li><p>The brown compound 'Y' is the complex $[Fe(NO)]SO_4$.</p></li>\n</ul>\n<p>Looking at the options, we can see that Option A matches our findings.</p>\n<p>Therefore, the correct option is <strong>A</strong>.</p>"
              },
              "hi": {
                "direction": null,
                "comprehension": null,
                "content": "<p>गैस ' X ' का ताजा बने हुए फेरस सल्फेट विलयन से उपचार करने पर भूरे वलय जैसा ' Y ' यौगिक मिलता है। यौगिक X और Y हैं :</p>\n\n\n",
                "options": [
                  {
                    "identifier": "A",
                    "content": "<p>NO और $[\\mathrm{Fe}(\\mathrm{NO})] \\mathrm{SO}_4$</p>"
                  },
                  {
                    "identifier": "B",
                    "content": "<p>$\\mathrm{NO}_2$ और $\\left[\\mathrm{Fe}\\left(\\mathrm{NO}_2\\right)\\right] \\mathrm{SO}_4$</p>"
                  },
                  {
                    "identifier": "C",
                    "content": "<p>$\\mathrm{N}_2 \\mathrm{O}$ और $\\left[\\mathrm{Fe}\\left(\\mathrm{N}_2 \\mathrm{O}\\right)\\right] \\mathrm{SO}_4$</p>"
                  },
                  {
                    "identifier": "D",
                    "content": "<p>$\\mathrm{N}_2 \\mathrm{O}_4$ और $\\left[\\mathrm{Fe}\\left(\\mathrm{N}_2 \\mathrm{O}_4\\right)\\right] \\mathrm{SO}_4$</p>\n"
                  }
                ],
                "explanation": "<p>यहाँ वर्णित अभिक्रिया प्रसिद्ध <strong>ब्राउन रिंग टेस्ट (भूरी वलय परीक्षण)</strong> है, जो नाइट्रेट आयनों ($NO_3^-$) के लिए एक पुष्टिकरण परीक्षण है। आइए इसके पीछे के रसायन विज्ञान को समझते हैं।</p>\n<ol>\n<li><p><strong>अभिकारकों को समझना:</strong></p>\n<ul>\n<li><p>इस परीक्षण में फेरस सल्फेट ($FeSO_4$) के ताज़ा बने विलयन का उपयोग किया जाता है। इसका ताज़ा होना आवश्यक है क्योंकि फेरस आयन ($Fe^{2+}$) हवा में मौजूद ऑक्सीजन द्वारा आसानी से फेरिक आयन ($Fe^{3+}$) में ऑक्सीकृत हो सकता है।</p></li>\n<li><p>प्रश्न में उल्लेख है कि एक गैस 'X' को इस विलयन के साथ उपचारित किया जाता है। एक मानक ब्राउन रिंग परीक्षण में, यह गैस <em>in situ</em> (अभिक्रिया मिश्रण के भीतर) उत्पन्न होती है। आइए देखें कैसे।</p></li></ul></li>\n<li><p><strong>गैस 'X' का निर्माण:</strong></p>\n<p>यह परीक्षण नाइट्रेट आयनों ($NO_3^-$) के लिए है। एक अम्लीय माध्यम में (आमतौर पर सांद्र $H_2SO_4$ मिलाकर प्रदान किया जाता है), नाइट्रेट आयन फेरस आयन ($Fe^{2+}$) को फेरिक आयन ($Fe^{3+}$) में ऑक्सीकृत करता है, और इस प्रक्रिया में, नाइट्रेट आयन स्वयं नाइट्रिक ऑक्साइड ($NO$) में अपचयित हो जाता है।</p>\n<p>संतुलित आयनिक समीकरण है:</p>\n<p>$$NO_3^- + 3Fe^{2+} + 4H^+ \\longrightarrow NO + 3Fe^{3+} + 2H_2O$$</p>\n<p>अतः, बनने वाली गैस 'X' <strong>नाइट्रिक ऑक्साइड, $NO$</strong> है।</p></li>\n<li><p><strong>भूरी वलय (यौगिक 'Y') का निर्माण:</strong></p>\n<p>उत्पन्न नाइट्रिक ऑक्साइड ($NO$) गैस फिर विलयन में मौजूद आधिक्य फेरस आयनों ($Fe^{2+}$) के साथ अभिक्रिया करके एक उपसहसंयोजक संकुल (coordination complex) बनाती है। इस संकुल का रंग विशिष्ट रूप से भूरा होता है।</p>\n<p>अभिक्रिया है:</p>\n<p>$$[Fe(H_2O)_6]^{2+} + NO \\longrightarrow [Fe(H_2O)_5(NO)]^{2+} + H_2O$$</p>\n<p>यह भूरे रंग का संकुल <strong>पेंटाएक्वानाइट्रोसिलआयरन(II) आयन</strong> है। संपूर्ण यौगिक 'Y' पेंटाएक्वानाइट्रोसिलआयरन(II) सल्फेट है, जिसका सूत्र $[Fe(H_2O)_5(NO)]SO_4$ है।</p>\n<p>विकल्पों में सरलता के लिए, जल के लिगेंड को अक्सर हटा दिया जाता है, और यौगिक को $[Fe(NO)]SO_4$ के रूप में लिखा जाता है।</p></li>\n</ol>\n<p><strong>निष्कर्ष:</strong></p>\n<ul>\n<li><p>गैस 'X' नाइट्रिक ऑक्साइड, $NO$ है।</p></li>\n<li><p>भूरा यौगिक 'Y' संकुल $[Fe(NO)]SO_4$ है।</p></li>\n</ul>\n<p>विकल्पों को देखने पर, हम पाते हैं कि विकल्प A हमारे निष्कर्षों से मेल खाता है।</p>\n<p>इसलिए, सही विकल्प <strong>A</strong> है।</p>"
              }
            },
            "section": [
              "chapter",
              "paper"
            ],
            "subject": "chemistry",
            "timeAllotted": 144000,
            "topic": "group-15-elements-nitrogen-family",
            "type": "mcq",
            "year": 2026,
            "isOutOfSyllabus": false,
            "isBonus": false,
            "tags": [],
            "yearKey": "jee-main-2026-online-6th-april-evening-shift",
            "bookmark": {
              "en": {
                "title": "JEE Main 2026 (Online) 6th April Evening Shift",
                "subTitle": "P Block Elements • Chemistry",
                "excerpt": "Treatment of a gas ' $X$ ' with a freshly prepared ferrous sulphate solution gives a compound ' $Y$ ' as a brown ring. The compounds X and Y are:\n"
              },
              "hi": {
                "title": "JEE Main 2026 (Online) 6th April Evening Shift",
                "subTitle": "P Block Elements • Chemistry",
                "excerpt": "गैस ' X ' का ताजा बने हुए फेरस सल्फेट विलयन से उपचार करने पर भूरे वलय जैसा ' Y ' यौगिक मिलता है। यौगिक X और Y हैं :\n\n\n"
              }
            },
            "questionId": "mnsik98y",
            "from": "pq"
          },
          {
            "question_id": "mnsik987",
            "chapter": "hydrocarbons",
            "chapterGroup": "organic-chemistry",
            "country": "in",
            "difficulty": "hard",
            "exam": "jee-main",
            "examGroup": "jee",
            "languages": [
              "en",
              "hi"
            ],
            "marks": 4,
            "negMarks": 1,
            "paperId": "jee-main-2026-online-6th-april-evening-shift",
            "paperTitle": "JEE Main 2026 (Online) 6th April Evening Shift",
            "permalink": "pconsider-the-following-reactions-total-number-of-electro-jee-main-chemistry-some-basic-concepts-of-chemistry-4csdfoczor1kbzph",
            "question": {
              "en": {
                "comprehension": null,
                "direction": null,
                "content": "<p>Consider the following reactions. Total number of electrons in the $\\pi$ bonds and lone pair of electrons in the product $(X)$ is :</p>\n<img alt=\"JEE Main 2026 (Online) 6th April Evening Shift Chemistry - Hydrocarbons Question 18 English\" src=\"https://app-content.cdn.examgoal.net/fly/@width/image/6y3zli1mnt3g08d/df21c118-7d17-4db0-af15-fb3f08e5a06c/94a8ddd0-34f6-11f1-a0ba-554d230e3732/file-6y3zli1mnt3g08e.png?format=png\" data-orsrc=\"https://app-content.cdn.examgoal.net/image/6y3zli1mnt3g08d/df21c118-7d17-4db0-af15-fb3f08e5a06c/94a8ddd0-34f6-11f1-a0ba-554d230e3732/file-6y3zli1mnt3g08e.png\" loading=\"lazy\" style=\"max-width:100%;height:auto;display:block;margin:0 auto;max-height:40vh;vertical-align:baseline\">",
                "options": [
                  {
                    "identifier": "A",
                    "content": "<p>12</p>"
                  },
                  {
                    "identifier": "B",
                    "content": "<p>16</p> "
                  },
                  {
                    "identifier": "C",
                    "content": "<p>14</p> "
                  },
                  {
                    "identifier": "D",
                    "content": "<p>18</p> "
                  }
                ],
                "explanation": "<p>Prolonged heating with HI reduces the $\\ce{-CHO}$ and all five $\\ce{-OH}$ groups of glucose, giving n-hexane:</p>\n<p>$$\\ce{OHC-(CHOH)4-CH2OH ->[HI, \\Delta] CH3-(CH2)4-CH3}$$</p>\n<p>Over $\\ce{V2O5}$ at 773 K and 10–20 atm, n-hexane is cyclised and dehydrogenated (aromatisation) to benzene:</p>\n<p>$$\\ce{C6H14 ->[V2O5, 773 K][10-20 atm] C6H6 + 4H2}$$</p>\n<p>Friedel–Crafts acylation of benzene with benzoyl chloride and anhydrous $\\ce{AlCl3}$ gives benzophenone, so X is $\\ce{C6H5-CO-C6H5}$:</p>\n<p>$$\\ce{C6H6 + C6H5COCl ->[anhyd. AlCl3] C6H5COC6H5 + HCl}$$</p>\n<p>Each benzene ring has 3 $\\pi$ bonds (6 electrons), so the two rings give 12 $\\pi$ electrons and the $\\ce{C=O}$ $\\pi$ bond gives 2 more: 14 $\\pi$ electrons.</p>\n<p>The carbonyl oxygen carries 2 lone pairs, i.e. 4 lone-pair electrons.</p>\n<p>Total $= 14 + 4 = 18$ electrons.</p>\n<p>Hence, the correct option is (D).</p>"
              },
              "hi": {
                "direction": null,
                "comprehension": null,
                "content": "<p>निम्नलिखित अभिक्रियाओं पर विचार करें। उत्पाद $(X)$ में $\\pi$ - आबन्धों के कुल इलेक्ट्रॉनों और एकाकी इलेक्ट्रॉन युग्मों की कुल संख्या है :</p>\n<img alt=\"JEE Main 2026 (Online) 6th April Evening Shift Chemistry - Hydrocarbons Question 18 Hindi\" src=\"https://app-content.cdn.examgoal.net/fly/@width/image/6y3zli1mnt3g08d/df21c118-7d17-4db0-af15-fb3f08e5a06c/94a8ddd0-34f6-11f1-a0ba-554d230e3732/file-6y3zli1mnt3g08e.png?format=png\" data-orsrc=\"https://app-content.cdn.examgoal.net/image/6y3zli1mnt3g08d/df21c118-7d17-4db0-af15-fb3f08e5a06c/94a8ddd0-34f6-11f1-a0ba-554d230e3732/file-6y3zli1mnt3g08e.png\" loading=\"lazy\" style=\"max-width:100%;height:auto;display:block;margin:0 auto;max-height:40vh;vertical-align:baseline\">",
                "options": [
                  {
                    "identifier": "A",
                    "content": "<p>12</p>\n"
                  },
                  {
                    "identifier": "B",
                    "content": "<p>16</p>"
                  },
                  {
                    "identifier": "C",
                    "content": "<p>14</p>\n"
                  },
                  {
                    "identifier": "D",
                    "content": "<p>18</p>"
                  }
                ],
                "explanation": "<p>HI के साथ लंबे समय तक गर्म करने पर ग्लूकोज़ का $\\ce{-CHO}$ और सभी पाँचों $\\ce{-OH}$ समूह अपचयित हो जाते हैं, जिससे n-हेक्सेन बनता है:</p>\n<p>$$\\ce{OHC-(CHOH)4-CH2OH ->[HI, \\Delta] CH3-(CH2)4-CH3}$$</p>\n<p>773 K तथा 10–20 atm पर $\\ce{V2O5}$ के ऊपर n-हेक्सेन का चक्रण और विहाइड्रोजनीकरण (ऐरोमैटीकरण) होकर बेन्ज़ीन बनती है:</p>\n<p>$$\\ce{C6H14 ->[V2O5, 773 K][10-20 atm] C6H6 + 4H2}$$</p>\n<p>बेन्ज़ॉयल क्लोराइड और निर्जल $\\ce{AlCl3}$ के साथ बेन्ज़ीन का फ्रीडेल–क्राफ़्ट्स ऐसिलीकरण बेन्ज़ोफ़ीनोन देता है, अतः X $\\ce{C6H5-CO-C6H5}$ है:</p>\n<p>$$\\ce{C6H6 + C6H5COCl ->[anhyd. AlCl3] C6H5COC6H5 + HCl}$$</p>\n<p>प्रत्येक बेन्ज़ीन वलय में 3 $\\pi$ आबंध (6 इलेक्ट्रॉन) होते हैं, अतः दोनों वलय 12 $\\pi$ इलेक्ट्रॉन देते हैं और $\\ce{C=O}$ का $\\pi$ आबंध 2 और देता है: कुल 14 $\\pi$ इलेक्ट्रॉन।</p>\n<p>कार्बोनिल ऑक्सीजन पर 2 एकाकी इलेक्ट्रॉन युग्म हैं, अर्थात् 4 एकाकी-युग्म इलेक्ट्रॉन।</p>\n<p>कुल $= 14 + 4 = 18$ इलेक्ट्रॉन।</p>\n<p>अतः, सही विकल्प (D) है।</p>"
              }
            },
            "section": [
              "chapter",
              "paper"
            ],
            "subject": "chemistry",
            "timeAllotted": 144000,
            "topic": "reaction-of-alkanes",
            "type": "mcq",
            "year": 2026,
            "isOutOfSyllabus": false,
            "isBonus": false,
            "tags": [],
            "yearKey": "jee-main-2026-online-6th-april-evening-shift",
            "bookmark": {
              "en": {
                "title": "JEE Main 2026 (Online) 6th April Evening Shift",
                "subTitle": "Hydrocarbons • Chemistry",
                "excerpt": "Consider the following reactions. Total number of electrons in the $\\pi$ bonds and lone pair of electrons in the product $(X)$ is :\n"
              },
              "hi": {
                "title": "JEE Main 2026 (Online) 6th April Evening Shift",
                "subTitle": "Hydrocarbons • Chemistry",
                "excerpt": "निम्नलिखित अभिक्रियाओं पर विचार करें। उत्पाद $(X)$ में $\\pi$ - आबन्धों के कुल इलेक्ट्रॉनों और एकाकी इलेक्ट्रॉन युग्मों की कुल संख्या है :\n"
              }
            },
            "questionId": "mnsik987",
            "from": "pq"
          },
          {
            "question_id": "mnsik977",
            "chapter": "compounds-containing-nitrogen",
            "chapterGroup": "organic-chemistry",
            "country": "in",
            "difficulty": "hard",
            "exam": "jee-main",
            "examGroup": "jee",
            "languages": [
              "en",
              "hi"
            ],
            "marks": 4,
            "negMarks": 1,
            "paperId": "jee-main-2026-online-6th-april-evening-shift",
            "paperTitle": "JEE Main 2026 (Online) 6th April Evening Shift",
            "permalink": "pthe-number-of-compounds-from-the-following-which-can-unde-jee-main-chemistry-some-basic-concepts-of-chemistry-aqgnswr9uolyeofv",
            "question": {
              "en": {
                "comprehension": null,
                "direction": null,
                "content": "<p>The number of compounds from the following which can undergo reaction with $\\mathrm{Br}_2 / \\mathrm{KOH}$ (alcoholic) to give respective products and these respective products can also be obtained separately by Gabriel phthalimide reaction is :</p>\n<img alt=\"JEE Main 2026 (Online) 6th April Evening Shift Chemistry - Compounds Containing Nitrogen Question 15 English\" src=\"https://app-content.cdn.examgoal.net/fly/@width/image/6y3zli1mnt3dn76/fb7403ad-4b60-4b80-8070-7170efdc66b4/52f93920-34f6-11f1-a0ba-554d230e3732/file-6y3zli1mnt3dn77.png?format=png\" data-orsrc=\"https://app-content.cdn.examgoal.net/image/6y3zli1mnt3dn76/fb7403ad-4b60-4b80-8070-7170efdc66b4/52f93920-34f6-11f1-a0ba-554d230e3732/file-6y3zli1mnt3dn77.png\" loading=\"lazy\" style=\"max-width:100%;height:auto;display:block;margin:0 auto;max-height:40vh;vertical-align:baseline\">",
                "options": [
                  {
                    "identifier": "A",
                    "content": "<p>5</p>"
                  },
                  {
                    "identifier": "B",
                    "content": "<p>4</p>"
                  },
                  {
                    "identifier": "C",
                    "content": "<p>3</p>"
                  },
                  {
                    "identifier": "D",
                    "content": "<p>6</p>"
                  }
                ],
                "explanation": "<p>$\\ce{Br2}/\\ce{KOH}$ (Hofmann bromamide degradation) converts only primary amides $\\ce{RCONH2}$ into primary amines $\\ce{RNH2}$ with one carbon atom less. The N-substituted amides $\\ce{C6H11CONHCH2CH3}$ and $\\ce{(CH3)3CCONHCH3}$ do not give this reaction.</p>\n<p>The four primary amides give: $\\ce{C6H5CONH2}$ to aniline $\\ce{C6H5NH2}$, $\\ce{C6H5CH2CONH2}$ to benzylamine $\\ce{C6H5CH2NH2}$, $\\ce{CH3CONH2}$ to methylamine $\\ce{CH3NH2}$, and $\\ce{C6H11CONH2}$ to cyclohexylamine $\\ce{C6H11NH2}$.</p>\n<p>Gabriel phthalimide synthesis gives primary aliphatic amines by nucleophilic substitution of an alkyl halide by the phthalimide anion followed by hydrolysis: benzyl chloride, methyl iodide and cyclohexyl bromide give benzylamine, methylamine and cyclohexylamine respectively.</p>\n<p>Aniline cannot be obtained by Gabriel synthesis, because aryl halides do not undergo nucleophilic substitution with the phthalimide anion.</p>\n<p>So 3 compounds satisfy both conditions.</p>\n<p>Hence, the correct option is (C).</p>"
              },
              "hi": {
                "direction": null,
                "comprehension": null,
                "content": "<p>निम्नलिखित में से उन यौगिकों की संख्या जो $\\mathrm{Br}_2 / \\mathrm{KOH}$ (ऐल्कोहॉलिक) के साथ अभिक्रिया से गुजरते हैं और अपना-अपना उत्पाद देते हैं तथा वे उत्पाद अलग से गैब्रियल थैलिमाइड अभिक्रिया से भी प्राप्त किये जा सकते हैं, हैं :</p><img alt=\"JEE Main 2026 (Online) 6th April Evening Shift Chemistry - Compounds Containing Nitrogen Question 15 Hindi\" src=\"https://app-content.cdn.examgoal.net/fly/@width/image/6y3zli1mnt3dn76/fb7403ad-4b60-4b80-8070-7170efdc66b4/52f93920-34f6-11f1-a0ba-554d230e3732/file-6y3zli1mnt3dn77.png?format=png\" data-orsrc=\"https://app-content.cdn.examgoal.net/image/6y3zli1mnt3dn76/fb7403ad-4b60-4b80-8070-7170efdc66b4/52f93920-34f6-11f1-a0ba-554d230e3732/file-6y3zli1mnt3dn77.png\" loading=\"lazy\" style=\"max-width:100%;height:auto;display:block;margin:0 auto;max-height:40vh;vertical-align:baseline\">",
                "options": [
                  {
                    "identifier": "A",
                    "content": "<p>5</p>\n"
                  },
                  {
                    "identifier": "B",
                    "content": "<p>4</p>\n"
                  },
                  {
                    "identifier": "C",
                    "content": "<p>3</p>\n"
                  },
                  {
                    "identifier": "D",
                    "content": "<p>6</p>"
                  }
                ],
                "explanation": "<p>$\\ce{Br2}/\\ce{KOH}$ (हॉफमान ब्रोमामाइड निम्नीकरण) केवल प्राथमिक ऐमाइडों $\\ce{RCONH2}$ को एक कार्बन परमाणु कम वाले प्राथमिक ऐमीनों $\\ce{RNH2}$ में परिवर्तित करता है। N-प्रतिस्थापित ऐमाइड $\\ce{C6H11CONHCH2CH3}$ और $\\ce{(CH3)3CCONHCH3}$ यह अभिक्रिया नहीं देते।</p>\n<p>चार प्राथमिक ऐमाइड ये उत्पाद देते हैं: $\\ce{C6H5CONH2}$ से ऐनिलीन $\\ce{C6H5NH2}$, $\\ce{C6H5CH2CONH2}$ से बेन्ज़िलऐमीन $\\ce{C6H5CH2NH2}$, $\\ce{CH3CONH2}$ से मेथिलऐमीन $\\ce{CH3NH2}$ तथा $\\ce{C6H11CONH2}$ से साइक्लोहेक्सिलऐमीन $\\ce{C6H11NH2}$।</p>\n<p>गैब्रियल थैलिमाइड संश्लेषण में ऐल्किल हैलाइड का थैलिमाइड ऋणायन द्वारा नाभिकरागी प्रतिस्थापन और उसके बाद जल-अपघटन होता है, जिससे प्राथमिक ऐलिफैटिक ऐमीन प्राप्त होते हैं: बेन्ज़िल क्लोराइड, मेथिल आयोडाइड और साइक्लोहेक्सिल ब्रोमाइड क्रमशः बेन्ज़िलऐमीन, मेथिलऐमीन और साइक्लोहेक्सिलऐमीन देते हैं।</p>\n<p>ऐनिलीन गैब्रियल संश्लेषण द्वारा प्राप्त नहीं की जा सकती, क्योंकि ऐरिल हैलाइड थैलिमाइड ऋणायन के साथ नाभिकरागी प्रतिस्थापन नहीं करते।</p>\n<p>अतः 3 यौगिक दोनों शर्तों को पूरा करते हैं।</p>\n<p>अतः, सही विकल्प (C) है।</p>"
              }
            },
            "section": [
              "chapter",
              "paper"
            ],
            "subject": "chemistry",
            "timeAllotted": 144000,
            "topic": "aliphatic-amines",
            "type": "mcq",
            "year": 2026,
            "isOutOfSyllabus": false,
            "isBonus": false,
            "yearKey": "jee-main-2026-online-6th-april-evening-shift",
            "bookmark": {
              "en": {
                "title": "JEE Main 2026 (Online) 6th April Evening Shift",
                "subTitle": "Compounds Containing Nitrogen • Chemistry",
                "excerpt": "The number of compounds from the following which can undergo reaction with $\\mathrm{Br}_2 / \\mathrm{KOH}$ (alcoholic) to give respective products and these respective products can also be obtained separately by Gabriel phthalimide reaction ..."
              },
              "hi": {
                "title": "JEE Main 2026 (Online) 6th April Evening Shift",
                "subTitle": "Compounds Containing Nitrogen • Chemistry",
                "excerpt": "निम्नलिखित में से उन यौगिकों की संख्या जो $\\mathrm{Br}_2 / \\mathrm{KOH}$ (ऐल्कोहॉलिक) के साथ अभिक्रिया से गुजरते हैं और अपना-अपना उत्पाद देते हैं तथा वे उत्पाद अलग से गैब्रियल थैलिमाइड अभिक्रिया से भी प्राप्त किये जा सकते हैं, हैं :"
              }
            },
            "questionId": "mnsik977",
            "from": "pq"
          },
          {
            "question_id": "mnsik96c",
            "chapter": "compounds-containing-nitrogen",
            "chapterGroup": "organic-chemistry",
            "country": "in",
            "difficulty": "medium",
            "exam": "jee-main",
            "examGroup": "jee",
            "languages": [
              "en",
              "hi"
            ],
            "marks": 4,
            "negMarks": 1,
            "paperId": "jee-main-2026-online-6th-april-evening-shift",
            "paperTitle": "JEE Main 2026 (Online) 6th April Evening Shift",
            "permalink": "pconsider-the-following-organic-reaction-sequence-choose-jee-main-chemistry-some-basic-concepts-of-chemistry-n9eoewbd5gwa7n6b",
            "question": {
              "en": {
                "comprehension": null,
                "direction": null,
                "content": "<p>Consider the following organic reaction sequence. Choose the final product $(X)$ from the following (consider the major product in all intermediate reactions)</p>\n<img alt=\"JEE Main 2026 (Online) 6th April Evening Shift Chemistry - Compounds Containing Nitrogen Question 16 English\" src=\"https://app-content.cdn.examgoal.net/fly/@width/image/6y3zli1mnt3bzby/883b84d0-a516-4370-a4f5-03017e2c3833/24ba3be0-34f6-11f1-a0ba-554d230e3732/file-6y3zli1mnt3bzbz.png?format=png\" data-orsrc=\"https://app-content.cdn.examgoal.net/image/6y3zli1mnt3bzby/883b84d0-a516-4370-a4f5-03017e2c3833/24ba3be0-34f6-11f1-a0ba-554d230e3732/file-6y3zli1mnt3bzbz.png\" loading=\"lazy\" style=\"max-width:100%;height:auto;display:block;margin:0 auto;max-height:40vh;vertical-align:baseline\">",
                "options": [
                  {
                    "identifier": "A",
                    "content": "<p>Benzene</p>\n"
                  },
                  {
                    "identifier": "B",
                    "content": "<p>Phenol</p>\n"
                  },
                  {
                    "identifier": "C",
                    "content": "<p>Propanol</p>\n"
                  },
                  {
                    "identifier": "D",
                    "content": "<p>Chlorobenzene</p>"
                  }
                ],
                "explanation": "<p>Propanoic acid with $\\ce{NH3}$ forms ammonium propanoate, which loses water on heating to give propanamide:</p>\n<p>$$\\ce{CH3CH2COOH + NH3 -> CH3CH2COO^-NH4^+ ->[\\Delta] CH3CH2CONH2 + H2O}$$</p>\n<p>NaOH/$\\ce{Br2}$ (Hofmann bromamide degradation) removes the carbonyl carbon and gives ethylamine:</p>\n<p>$$\\ce{CH3CH2CONH2 + Br2 + 4NaOH -> CH3CH2NH2 + 2NaBr + Na2CO3 + 2H2O}$$</p>\n<p>$\\ce{HNO2}$ in water at $0\\,^{\\circ}\\text{C}$ converts the primary aliphatic amine, through its unstable diazonium ion, into ethanol:</p>\n<p>$$\\ce{CH3CH2NH2 + HNO2 -> CH3CH2OH + N2 + H2O}$$</p>\n<p>Ethanol reduces benzenediazonium chloride, replacing $\\ce{-N2^+}$ by H, and is itself oxidised to ethanal:</p>\n<p>$$\\ce{C6H5N2^+Cl^- + CH3CH2OH -> C6H6 + N2 + CH3CHO + HCl}$$</p>\n<p>So X is benzene; phenol would need the diazonium salt to be warmed with water.</p>\n<p>Hence, the correct option is (A).</p>"
              },
              "hi": {
                "direction": null,
                "comprehension": null,
                "content": "<p>निम्नलिखित दिये गये कार्बनिक अभिक्रिया के अनुक्रम पर विचार करें। निम्नलिखित में से अन्तिम उत्पाद $(X)$ को चुनिये। (सभी मध्यांन्तर अभिक्रियाओं के लिए मुख्य उत्पाद पर विचार करें)</p><img alt=\"JEE Main 2026 (Online) 6th April Evening Shift Chemistry - Compounds Containing Nitrogen Question 16 Hindi\" src=\"https://app-content.cdn.examgoal.net/fly/@width/image/6y3zli1mnt3bzby/883b84d0-a516-4370-a4f5-03017e2c3833/24ba3be0-34f6-11f1-a0ba-554d230e3732/file-6y3zli1mnt3bzbz.png?format=png\" data-orsrc=\"https://app-content.cdn.examgoal.net/image/6y3zli1mnt3bzby/883b84d0-a516-4370-a4f5-03017e2c3833/24ba3be0-34f6-11f1-a0ba-554d230e3732/file-6y3zli1mnt3bzbz.png\" loading=\"lazy\" style=\"max-width:100%;height:auto;display:block;margin:0 auto;max-height:40vh;vertical-align:baseline\">",
                "options": [
                  {
                    "identifier": "A",
                    "content": "<p>बेन्जीन</p>"
                  },
                  {
                    "identifier": "B",
                    "content": "<p>फ़ीनॉल</p>"
                  },
                  {
                    "identifier": "C",
                    "content": "<p>प्रोपेनॉल</p>"
                  },
                  {
                    "identifier": "D",
                    "content": "<p>क्लोरोबेन्जीन</p>"
                  }
                ],
                "explanation": "<p>प्रोपेनॉइक अम्ल $\\ce{NH3}$ के साथ अमोनियम प्रोपेनोएट बनाता है, जो गर्म करने पर जल त्यागकर प्रोपेनैमाइड देता है :</p>\n<p>$$\\ce{CH3CH2COOH + NH3 -> CH3CH2COO^-NH4^+ ->[\\Delta] CH3CH2CONH2 + H2O}$$</p>\n<p>NaOH/$\\ce{Br2}$ (हॉफमान ब्रोमामाइड निम्नीकरण) कार्बोनिल कार्बन को हटा देता है और एथिलऐमीन देता है :</p>\n<p>$$\\ce{CH3CH2CONH2 + Br2 + 4NaOH -> CH3CH2NH2 + 2NaBr + Na2CO3 + 2H2O}$$</p>\n<p>$\\ce{HNO2}$, जल में $0\\,^{\\circ}\\text{C}$ पर, प्राथमिक ऐलिफैटिक ऐमीन को, उसके अस्थायी डाइऐज़ोनियम आयन द्वारा, एथेनॉल में परिवर्तित कर देता है :</p>\n<p>$$\\ce{CH3CH2NH2 + HNO2 -> CH3CH2OH + N2 + H2O}$$</p>\n<p>एथेनॉल बेन्ज़ीनडाइऐज़ोनियम क्लोराइड का अपचयन करता है, $\\ce{-N2^+}$ को H से प्रतिस्थापित कर देता है, और स्वयं एथेनैल में ऑक्सीकृत हो जाता है :</p>\n<p>$$\\ce{C6H5N2^+Cl^- + CH3CH2OH -> C6H6 + N2 + CH3CHO + HCl}$$</p>\n<p>अतः X बेन्ज़ीन है; फ़ीनॉल के लिए डाइऐज़ोनियम लवण को जल के साथ गर्म करना आवश्यक होता।</p>\n<p>अतः, सही विकल्प (A) है।</p>"
              }
            },
            "section": [
              "chapter",
              "paper"
            ],
            "subject": "chemistry",
            "timeAllotted": 144000,
            "topic": "diazonium-salts-and-other-nitrogen-containing-compounds",
            "type": "mcq",
            "year": 2026,
            "isOutOfSyllabus": false,
            "isBonus": false,
            "tags": [],
            "yearKey": "jee-main-2026-online-6th-april-evening-shift",
            "bookmark": {
              "en": {
                "title": "JEE Main 2026 (Online) 6th April Evening Shift",
                "subTitle": "Compounds Containing Nitrogen • Chemistry",
                "excerpt": "Consider the following organic reaction sequence. Choose the final product $(X)$ from the following (consider the major product in all intermediate reactions)\n"
              },
              "hi": {
                "title": "JEE Main 2026 (Online) 6th April Evening Shift",
                "subTitle": "Compounds Containing Nitrogen • Chemistry",
                "excerpt": "निम्नलिखित दिये गये कार्बनिक अभिक्रिया के अनुक्रम पर विचार करें। निम्नलिखित में से अन्तिम उत्पाद $(X)$ को चुनिये। (सभी मध्यांन्तर अभिक्रियाओं के लिए मुख्य उत्पाद पर विचार करें)"
              }
            },
            "questionId": "mnsik96c",
            "from": "pq"
          },
          {
            "question_id": "mnsik95h",
            "chapter": "alcohols-phenols-and-ethers",
            "chapterGroup": "organic-chemistry",
            "country": "in",
            "difficulty": "easy",
            "exam": "jee-main",
            "examGroup": "jee",
            "languages": [
              "en",
              "hi"
            ],
            "marks": 4,
            "negMarks": 1,
            "paperId": "jee-main-2026-online-6th-april-evening-shift",
            "paperTitle": "JEE Main 2026 (Online) 6th April Evening Shift",
            "permalink": "p-text--consider-the-following-reaction--p-ps-jee-main-chemistry-some-basic-concepts-of-chemistry-s3pdetnjcsvdvggo",
            "question": {
              "en": {
                "comprehension": null,
                "direction": null,
                "content": "<p>Consider the following reaction.</p>\n<img alt=\"JEE Main 2026 (Online) 6th April Evening Shift Chemistry - Alcohols, Phenols and Ethers Question 16 English\" src=\"https://app-content.cdn.examgoal.net/fly/@width/image/6y3zli1mnt3a1na/ed085a8f-cc0a-4cc2-8bdf-eb7f6168e503/eee5b760-34f5-11f1-a0ba-554d230e3732/file-6y3zli1mnt3a1nb.png?format=png\" data-orsrc=\"https://app-content.cdn.examgoal.net/image/6y3zli1mnt3a1na/ed085a8f-cc0a-4cc2-8bdf-eb7f6168e503/eee5b760-34f5-11f1-a0ba-554d230e3732/file-6y3zli1mnt3a1nb.png\" loading=\"lazy\" style=\"max-width:100%;height:auto;display:block;margin:0 auto;max-height:40vh;vertical-align:baseline\">\n<p><b>Statement I :</b> In the above reaction, product formed will be a mixture of benzyl alcohol and iodobenzene.</p>\n<p><b>Statement II :</b> In the above reaction, the $-\\mathrm{O}-\\mathrm{CH}_2-$ bond is cleaved to give the product.</p>\n<p>In the light of the above statements, choose the correct answer from the options given below :</p>",
                "options": [
                  {
                    "identifier": "A",
                    "content": "<p>Both Statement I and Statement II are true</p>\n"
                  },
                  {
                    "identifier": "B",
                    "content": "<p>Both Statement I and Statement II are false</p>\n"
                  },
                  {
                    "identifier": "C",
                    "content": "<p>Statement I is true but Statement II is false</p>\n"
                  },
                  {
                    "identifier": "D",
                    "content": "<p>Statement I is false but Statement II is true</p>"
                  }
                ],
                "explanation": "<p>Benzyl phenyl ether is first protonated by HI at the oxygen atom.</p>\n<p>The $\\ce{O-C6H5}$ bond does not break: the oxygen lone pair is in resonance with the ring, giving this bond partial double-bond character, and the $sp^2$ ring carbon neither undergoes nucleophilic attack nor forms a stable phenyl cation.</p>\n<p>The $\\ce{O-CH2}$ bond breaks instead, because iodide readily attacks the benzylic carbon (the benzylic carbocation, or the $S_N2$ transition state at $\\ce{CH2}$, is stabilised by the ring).</p>\n<p>$$\\ce{C6H5-O-CH2-C6H5 + HI -> C6H5OH + C6H5CH2I}$$</p>\n<p>The products are phenol and benzyl iodide, not benzyl alcohol and iodobenzene, so Statement I is false; the $\\ce{-O-CH2-}$ bond is the one cleaved, so Statement II is true.</p>\n<p>Hence, the correct option is (D).</p>"
              },
              "hi": {
                "direction": null,
                "comprehension": null,
                "content": "<p>निम्नलिखित अभिक्रिया पर विचार करें :</p>\n<img alt=\"JEE Main 2026 (Online) 6th April Evening Shift Chemistry - Alcohols, Phenols and Ethers Question 16 Hindi\" src=\"https://app-content.cdn.examgoal.net/fly/@width/image/6y3zli1mnt3a1na/ed085a8f-cc0a-4cc2-8bdf-eb7f6168e503/eee5b760-34f5-11f1-a0ba-554d230e3732/file-6y3zli1mnt3a1nb.png?format=png\" data-orsrc=\"https://app-content.cdn.examgoal.net/image/6y3zli1mnt3a1na/ed085a8f-cc0a-4cc2-8bdf-eb7f6168e503/eee5b760-34f5-11f1-a0ba-554d230e3732/file-6y3zli1mnt3a1nb.png\" loading=\"lazy\" style=\"max-width:100%;height:auto;display:block;margin:0 auto;max-height:40vh;vertical-align:baseline\">\n<p>कथन I : उपर्युक्त अभिक्रिया में, उत्पन्न उत्पाद बेन्जिल ऐल्कोहॉल और आयोडोबेन्जीन का मिश्रण है।</p>\n<p>कथन II : उपर्युक्त अभिक्रिया में, $-\\mathrm{O}-\\mathrm{CH}_2-$ आबन्ध विदलित होकर उत्पाद देता है।</p>\n<p>उपर्युक्त कथनों के आलोक में, नीचे दिये गये विकल्पों में से सही उत्तर चुनिये :</p>",
                "options": [
                  {
                    "identifier": "A",
                    "content": "<p>दोनों कथन I और कथन II सत्य हैं।</p>\n\n"
                  },
                  {
                    "identifier": "B",
                    "content": "<p>दोनों कथन I और कथन II असत्य हैं।</p>"
                  },
                  {
                    "identifier": "C",
                    "content": "<p>कथन I सत्य है लेकिन कथन II असत्य है।</p>"
                  },
                  {
                    "identifier": "D",
                    "content": "<p>कथन I असत्य है लेकिन कथन II सत्य है।</p>"
                  }
                ],
                "explanation": "<p>बेन्ज़िल फ़ेनिल ईथर पहले HI द्वारा ऑक्सीजन परमाणु पर प्रोटॉनित होता है।</p>\n<p>$\\ce{O-C6H5}$ आबंध नहीं टूटता: ऑक्सीजन का एकाकी इलेक्ट्रॉन युग्म वलय के साथ अनुनाद में है, जिससे इस आबंध में आंशिक द्विआबंध लक्षण आ जाता है, और $sp^2$ वलय कार्बन न तो नाभिकस्नेही आक्रमण करता है और न स्थायी फ़ेनिल धनायन बनाता है।</p>\n<p>इसके स्थान पर $\\ce{O-CH2}$ आबंध टूटता है, क्योंकि आयोडाइड बेन्ज़िलिक कार्बन पर सरलता से आक्रमण करता है (बेन्ज़िलिक कार्बधनायन, या $S_N2$ संक्रमण अवस्था जो $\\ce{CH2}$ पर है, वलय द्वारा स्थायी होती है)।</p>\n<p>$$\\ce{C6H5-O-CH2-C6H5 + HI -> C6H5OH + C6H5CH2I}$$</p>\n<p>उत्पाद फ़ीनॉल और बेन्ज़िल आयोडाइड हैं, बेन्ज़िल ऐल्कोहॉल और आयोडोबेन्ज़ीन नहीं, इसलिए कथन I असत्य है; $\\ce{-O-CH2-}$ आबंध ही विदलित होता है, इसलिए कथन II सत्य है।</p>\n<p>अतः, सही विकल्प (D) है।</p>"
              }
            },
            "section": [
              "chapter",
              "paper"
            ],
            "subject": "chemistry",
            "timeAllotted": 144000,
            "topic": "properties-preparation-and-uses-of-ethers",
            "type": "mcq",
            "year": 2026,
            "isOutOfSyllabus": false,
            "isBonus": false,
            "yearKey": "jee-main-2026-online-6th-april-evening-shift",
            "bookmark": {
              "en": {
                "title": "JEE Main 2026 (Online) 6th April Evening Shift",
                "subTitle": "Alcohols Phenols and Ethers • Chemistry",
                "excerpt": "Consider the following reaction.\n\nStatement I : In the above reaction, product formed will be a mixture of benzyl alcohol and iodobenzene.\nStatement II : In the above reaction, the $-\\mathrm{O}-\\mathrm{CH}_2-$ bond is cleaved to give the pr..."
              },
              "hi": {
                "title": "JEE Main 2026 (Online) 6th April Evening Shift",
                "subTitle": "Alcohols Phenols and Ethers • Chemistry",
                "excerpt": "निम्नलिखित अभिक्रिया पर विचार करें :\n\nकथन I : उपर्युक्त अभिक्रिया में, उत्पन्न उत्पाद बेन्जिल ऐल्कोहॉल और आयोडोबेन्जीन का मिश्रण है।\nकथन II : उपर्युक्त अभिक्रिया में, $-\\mathrm{O}-\\mathrm{CH}_2-$ आबन्ध विदलित होकर उत्पाद देता है।\nउपर्युक्त ..."
              }
            },
            "questionId": "mnsik95h",
            "from": "pq"
          },
          {
            "question_id": "mnsik94k",
            "chapter": "aldehydes-ketones-and-carboxylic-acids",
            "chapterGroup": "organic-chemistry",
            "country": "in",
            "difficulty": "medium",
            "exam": "jee-main",
            "examGroup": "jee",
            "languages": [
              "en",
              "hi"
            ],
            "marks": 4,
            "negMarks": 1,
            "paperId": "jee-main-2026-online-6th-april-evening-shift",
            "paperTitle": "JEE Main 2026 (Online) 6th April Evening Shift",
            "permalink": "pan-optically-active-alkyl-bromide-mathrmc4-mathrmh-jee-main-chemistry-some-basic-concepts-of-chemistry-cvahbybdbexk5sk3",
            "question": {
              "en": {
                "comprehension": null,
                "direction": null,
                "content": "<p>An optically active alkyl bromide $\\mathrm{C}_4 \\mathrm{H}_9 \\mathrm{Br}$, reacts with ethanolic KOH to form major compound $[\\mathrm{A}]$ which reacts with bromine to give compound $[\\mathrm{B}]$. Compound $[\\mathrm{B}]$ reacts with ethanolic KOH and sodamide to give compound [C]. One molecule of water adds to compound [C] on warming with mercuric sulphate and dilute sulphuric acid at 333 K to form compound [D]. The functional group in compound D will be confirmed by :</p>",
                "options": [
                  {
                    "identifier": "A",
                    "content": "<p>Haloform test</p>\n"
                  },
                  {
                    "identifier": "B",
                    "content": "<p>Lucas test</p>\n"
                  },
                  {
                    "identifier": "C",
                    "content": "<p>Silver mirror test</p>\n"
                  },
                  {
                    "identifier": "D",
                    "content": "<p>Benedict test</p>"
                  }
                ],
                "explanation": "<p>An optically active $\\ce{C4H9Br}$ must have a chiral carbon, so it is 2-bromobutane, $\\ce{CH3CH(Br)CH2CH3}$.</p>\n<p>Dehydrobromination with ethanolic KOH follows Saytzeff's rule and gives but-2-ene (A): $\\ce{CH3CH(Br)CH2CH3 ->[alc. KOH] CH3CH=CHCH3}$.</p>\n<p>Bromine adds to give 2,3-dibromobutane (B), $\\ce{CH3CHBrCHBrCH3}$, and double dehydrobromination with ethanolic KOH and then sodamide gives but-2-yne (C), $\\ce{CH3C#CCH3}$.</p>\n<p>Mercury(II)-catalysed hydration adds one molecule of water through the enol to give butan-2-one (D):</p>\n<p>$$\\ce{CH3C#CCH3 ->[HgSO4, dil. H2SO4][333 K] CH3COCH2CH3}$$</p>\n<p>D is a methyl ketone (a $\\ce{CH3CO-}$ group), which is confirmed by the haloform (iodoform) test. It has no aldehyde group for the silver mirror or Benedict test and no OH group for the Lucas test.</p>\n<p>Hence, the correct option is (A).</p>"
              },
              "hi": {
                "direction": null,
                "comprehension": null,
                "content": "<p>एक प्रकाशिक घूर्णक एल्किल ब्रोमाइड $\\mathrm{C}_4 \\mathrm{H}_9 \\mathrm{Br}$, ऐथेनॉल में पोटैशियम हाइड्रॉक्साइड से क्रिया करके मुख्य यौगिक $[\\mathrm{A}]$ देता है जो ब्रोमीन से क्रिया कर यौगिक $[\\mathrm{B}]$ देता है। यौगिक $[\\mathrm{B}]$ ऐथेनालिक KOH एवं सोडामाइड से क्रिया करके यौगिक $[\\mathrm{C}]$ देता है। यौगिक $[\\mathrm{C}]$ को मरक्युरिक सल्फेट और तनु सल्फ्यूरिक अम्ल के साथ 333 K पर गरम करने के साथ जल का एक अणु योग कर के यौगिक $[\\mathrm{D}]$ बनाता है। यौगिक D के क्रियात्मक समूह की सम्पुष्टि होगी :</p>\n\n\n",
                "options": [
                  {
                    "identifier": "A",
                    "content": "<p>हैलोफॉर्म परीक्षण द्वारा</p>"
                  },
                  {
                    "identifier": "B",
                    "content": "<p>ल्यूकास परीक्षण द्वारा</p>"
                  },
                  {
                    "identifier": "C",
                    "content": "<p>रजत दर्पण परीक्षण द्वारा</p>\n"
                  },
                  {
                    "identifier": "D",
                    "content": "<p>बैनेडिक्ट परीक्षण द्वारा</p>"
                  }
                ],
                "explanation": "<p>ध्रुवण घूर्णक $\\ce{C4H9Br}$ में किरेल कार्बन होना चाहिए, अतः यह 2-ब्रोमोब्यूटेन, $\\ce{CH3CH(Br)CH2CH3}$ है।</p>\n<p>ऐथेनॉलिक KOH द्वारा द्विहाइड्रोहैलोजनन सैटज़ेफ़ नियम का पालन करता है और ब्यूट-2-ईन (A) देता है: $\\ce{CH3CH(Br)CH2CH3 ->[alc. KOH] CH3CH=CHCH3}$।</p>\n<p>ब्रोमीन जुड़कर 2,3-डाइब्रोमोब्यूटेन (B), $\\ce{CH3CHBrCHBrCH3}$ देता है, और ऐथेनॉलिक KOH तथा फिर सोडामाइड द्वारा द्विहाइड्रोहैलोजनन से ब्यूट-2-आइन (C), $\\ce{CH3C#CCH3}$ प्राप्त होता है।</p>\n<p>मर्करी(II) उत्प्रेरित जलयोजन ईनॉल के माध्यम से जल का एक अणु जोड़कर ब्यूटेन-2-ओन (D) देता है:</p>\n<p>$$\\ce{CH3C#CCH3 ->[HgSO4, dil. H2SO4][333 K] CH3COCH2CH3}$$</p>\n<p>D एक मेथिल कीटोन ($\\ce{CH3CO-}$ समूह) है, जिसकी पुष्टि हैलोफ़ॉर्म (आयोडोफ़ॉर्म) परीक्षण से होती है। इसमें रजत दर्पण या बेनेडिक्ट परीक्षण के लिए ऐल्डिहाइड समूह नहीं है और ल्यूकास परीक्षण के लिए OH समूह नहीं है।</p>\n<p>अतः, सही विकल्प (A) है।</p>"
              }
            },
            "section": [
              "chapter",
              "paper"
            ],
            "subject": "chemistry",
            "timeAllotted": 144000,
            "topic": "tests-for-aldehyde-and-ketones",
            "type": "mcq",
            "year": 2026,
            "isOutOfSyllabus": false,
            "isBonus": false,
            "tags": [],
            "yearKey": "jee-main-2026-online-6th-april-evening-shift",
            "bookmark": {
              "en": {
                "title": "JEE Main 2026 (Online) 6th April Evening Shift",
                "subTitle": "Aldehydes Ketones and Carboxylic Acids • Chemistry",
                "excerpt": "An optically active alkyl bromide $\\mathrm{C}_4 \\mathrm{H}_9 \\mathrm{Br}$, reacts with ethanolic KOH to form major compound $[\\mathrm{A}]$ which reacts with bromine to give compound $[\\mathrm{B}]$. Compound $[\\mathrm{B}]$ reacts with ethano..."
              },
              "hi": {
                "title": "JEE Main 2026 (Online) 6th April Evening Shift",
                "subTitle": "Aldehydes Ketones and Carboxylic Acids • Chemistry",
                "excerpt": "एक प्रकाशिक घूर्णक एल्किल ब्रोमाइड $\\mathrm{C}_4 \\mathrm{H}_9 \\mathrm{Br}$, ऐथेनॉल में पोटैशियम हाइड्रॉक्साइड से क्रिया करके मुख्य यौगिक $[\\mathrm{A}]$ देता है जो ब्रोमीन से क्रिया कर यौगिक $[\\mathrm{B}]$ देता है। यौगिक $[\\mathrm{B}]$ ऐथेना..."
              }
            },
            "questionId": "mnsik94k",
            "from": "pq"
          },
          {
            "question_id": "mnsik935",
            "chapter": "aldehydes-ketones-and-carboxylic-acids",
            "chapterGroup": "organic-chemistry",
            "country": "in",
            "difficulty": "medium",
            "exam": "jee-main",
            "examGroup": "jee",
            "languages": [
              "en",
              "hi"
            ],
            "marks": 4,
            "negMarks": 1,
            "paperId": "jee-main-2026-online-6th-april-evening-shift",
            "paperTitle": "JEE Main 2026 (Online) 6th April Evening Shift",
            "permalink": "p-x--is-the-product-which-is-obtained-by-the-hydrolysi-jee-main-chemistry-some-basic-concepts-of-chemistry-d7ytd57hzzbudepa",
            "question": {
              "en": {
                "comprehension": null,
                "direction": null,
                "content": "<p>' $x$ ' is the product which is obtained by the hydrolysis of prop-1-yne in the presence of mercuric sulphate under dilute acidic medium at 333 K . ' $y$ ' is the product which is obtained by the reaction of ethane nitrile with methyl magnesium bromide in dry ether followed by hydrolysis. IUPAC name of product obtained from ' $x$ ' and ' $y$ ' in the presence of barium hydroxide followed by heating is :</p>\n",
                "options": [
                  {
                    "identifier": "A",
                    "content": "<p>2-Methylpent-4-en-3-one</p>\n"
                  },
                  {
                    "identifier": "B",
                    "content": "<p>4-Methylpent-3-en-2-one</p>\n"
                  },
                  {
                    "identifier": "C",
                    "content": "<p>4-Methylpent-1-ene</p>\n"
                  },
                  {
                    "identifier": "D",
                    "content": "<p>2-Methylpent-3-one</p>"
                  }
                ],
                "explanation": "<p>Hydration of propyne with $\\ce{HgSO4}$ in dilute $\\ce{H2SO4}$ follows Markovnikov's rule; the enol $\\ce{CH3C(OH)=CH2}$ tautomerises to propanone, so $x$ is $\\ce{CH3COCH3}$.</p>\n<p>$\\ce{CH3MgBr}$ adds to the $\\ce{C#N}$ of ethanenitrile to give $\\ce{(CH3)2C=NMgBr}$, which hydrolyses to propanone, so $y$ is also $\\ce{CH3COCH3}$.</p>\n<p>With $\\ce{Ba(OH)2}$ two molecules of propanone undergo aldol addition to give 4-hydroxy-4-methylpentan-2-one, which loses water on heating:</p>\n<p>$$\\ce{2CH3COCH3 ->[Ba(OH)2] (CH3)2C(OH)CH2COCH3 ->[\\Delta] (CH3)2C=CHCOCH3 + H2O}$$</p>\n<p>Numbering from the end nearer the carbonyl puts $\\ce{C=O}$ at C2, $\\ce{C=C}$ at C3 and the methyl group at C4, so the product is 4-methylpent-3-en-2-one (mesityl oxide).</p>\n<p>Hence, the correct option is (B).</p>"
              },
              "hi": {
                "direction": null,
                "comprehension": null,
                "content": "<p>' $x$ ' एक उत्पाद है जो प्रोप- 1 -आईन के 333 K पर, मरक्यूरिक सल्फेट की उपस्थिति में तनु अम्लीय माध्यम में जल अपघटन से बनता है। ' $y$ ' उत्पाद जो शुष्क ईथर में ऐथेन नाइट्राइल का मेथिल मैग्नीशियम ब्रोमाइड के साथ अभिक्रिया, तथा बाद में जल अपघटन से बनता है। ' $x$ ' एवं ' $y$ ' से बेरियम हाइड्रॉक्साइड की उपस्थिति तदुपरान्त गर्म करने से प्राप्त उत्पाद का IUPAC नाम है :</p>\n\n",
                "options": [
                  {
                    "identifier": "A",
                    "content": "<p>2-मेथिलपेन्ट-4-ईन-3-ओन</p>"
                  },
                  {
                    "identifier": "B",
                    "content": "<p>4-मेथिलपेन्ट-3-ईन-2-ओन</p>"
                  },
                  {
                    "identifier": "C",
                    "content": "<p>4-मेथिलपेन्ट-1-ईन</p>"
                  },
                  {
                    "identifier": "D",
                    "content": "<p>2-मेथिलपेन्ट-3-ओन</p>\n"
                  }
                ],
                "explanation": "<p>प्रोपाइन का $\\ce{HgSO4}$ के साथ तनु $\\ce{H2SO4}$ में जलयोजन मार्कोनीकोव नियम का पालन करता है; ईनॉल $\\ce{CH3C(OH)=CH2}$ का चलावयवीकरण होकर प्रोपेनोन बनता है, अतः $x$ $\\ce{CH3COCH3}$ है।</p>\n<p>$\\ce{CH3MgBr}$, ऐथेन नाइट्राइल के $\\ce{C#N}$ पर योग करके $\\ce{(CH3)2C=NMgBr}$ देता है, जिसका जल अपघटन होने पर प्रोपेनोन बनता है, अतः $y$ भी $\\ce{CH3COCH3}$ है।</p>\n<p>$\\ce{Ba(OH)2}$ के साथ प्रोपेनोन के दो अणु ऐल्डोल योग करके 4-हाइड्रॉक्सी-4-मेथिलपेन्टेन-2-ओन देते हैं, जो गर्म करने पर जल त्याग देता है :</p>\n<p>$$\\ce{2CH3COCH3 ->[Ba(OH)2] (CH3)2C(OH)CH2COCH3 ->[\\Delta] (CH3)2C=CHCOCH3 + H2O}$$</p>\n<p>कार्बोनिल के निकटतम सिरे से क्रमांकन करने पर $\\ce{C=O}$ C2 पर, $\\ce{C=C}$ C3 पर और मेथिल समूह C4 पर आता है, अतः उत्पाद 4-मेथिलपेन्ट-3-ईन-2-ओन (मेसिटिल ऑक्साइड) है।</p>\n<p>अतः, सही विकल्प (B) है।</p>"
              }
            },
            "section": [
              "chapter",
              "paper"
            ],
            "subject": "chemistry",
            "timeAllotted": 144000,
            "topic": "chemical-reactions-for-aldehydes-and-ketones",
            "type": "mcq",
            "year": 2026,
            "isOutOfSyllabus": false,
            "isBonus": false,
            "tags": [],
            "yearKey": "jee-main-2026-online-6th-april-evening-shift",
            "bookmark": {
              "en": {
                "title": "JEE Main 2026 (Online) 6th April Evening Shift",
                "subTitle": "Aldehydes Ketones and Carboxylic Acids • Chemistry",
                "excerpt": "' $x$ ' is the product which is obtained by the hydrolysis of prop-1-yne in the presence of mercuric sulphate under dilute acidic medium at 333 K . ' $y$ ' is the product which is obtained by the reaction of ethane nitrile with methyl magne..."
              },
              "hi": {
                "title": "JEE Main 2026 (Online) 6th April Evening Shift",
                "subTitle": "Aldehydes Ketones and Carboxylic Acids • Chemistry",
                "excerpt": "' $x$ ' एक उत्पाद है जो प्रोप- 1 -आईन के 333 K पर, मरक्यूरिक सल्फेट की उपस्थिति में तनु अम्लीय माध्यम में जल अपघटन से बनता है। ' $y$ ' उत्पाद जो शुष्क ईथर में ऐथेन नाइट्राइल का मेथिल मैग्नीशियम ब्रोमाइड के साथ अभिक्रिया, तथा बाद में जल अपघट..."
              }
            },
            "questionId": "mnsik935",
            "from": "pq"
          },
          {
            "question_id": "mnsik922",
            "chapter": "basics-of-organic-chemistry",
            "chapterGroup": "organic-chemistry",
            "country": "in",
            "difficulty": "medium",
            "exam": "jee-main",
            "examGroup": "jee",
            "languages": [
              "en",
              "hi"
            ],
            "marks": 4,
            "negMarks": 1,
            "paperId": "jee-main-2026-online-6th-april-evening-shift",
            "paperTitle": "JEE Main 2026 (Online) 6th April Evening Shift",
            "permalink": "pshown-below-is-the-structure-of-methyl-acetate-with-three-jee-main-chemistry-some-basic-concepts-of-chemistry-cco25jqa4zicuw9p",
            "question": {
              "en": {
                "comprehension": null,
                "direction": null,
                "content": "<p>Shown below is the structure of methyl acetate with three different $\\alpha, \\beta$ and $\\gamma$ carbon - oxygen bonds.</p>\n<p><img alt=\"JEE Main 2026 (Online) 6th April Evening Shift Chemistry - Basics of Organic Chemistry Question 25 English\" src=\"https://app-content.cdn.examgoal.net/fly/@width/image/6y3zli1mnt37ry9/16636331-dc2f-4918-a42d-8e390fdedcfa/afca2b10-34f5-11f1-a0ba-554d230e3732/file-6y3zli1mnt37rya.png?format=png\" data-orsrc=\"https://app-content.cdn.examgoal.net/image/6y3zli1mnt37ry9/16636331-dc2f-4918-a42d-8e390fdedcfa/afca2b10-34f5-11f1-a0ba-554d230e3732/file-6y3zli1mnt37rya.png\" loading=\"lazy\" style=\"max-width:100%;height:auto;display:block;margin:0 auto;max-height:40vh;vertical-align:baseline\"></p>\n<p>The correct order of bond lengths of these bonds is :</p>",
                "options": [
                  {
                    "identifier": "A",
                    "content": "<p>$$ \\alpha>\\beta>\\gamma $$</p>\n"
                  },
                  {
                    "identifier": "B",
                    "content": "<p>$$ \\alpha<\\beta<\\gamma $$</p>\n"
                  },
                  {
                    "identifier": "C",
                    "content": "<p>$$ \\alpha=\\beta=\\gamma $$</p>\n"
                  },
                  {
                    "identifier": "D",
                    "content": "<p>$$ \\alpha<\\beta=\\gamma $$</p>"
                  }
                ],
                "explanation": "<p>In methyl acetate, $\\alpha$ is the $\\ce{C=O}$ bond, $\\beta$ is the bond between the carbonyl carbon and the ester oxygen, and $\\gamma$ is the bond between that oxygen and the methyl carbon.</p>\n<p>A lone pair of the ester oxygen is delocalised into the carbonyl group:</p>\n<p>$$\\ce{CH3-C(=O)-O-CH3 &lt;-> CH3-C(-O^{-})=O^{+}-CH3}$$</p>\n<p>The neutral first structure contributes more, so $\\alpha$ keeps most of its double-bond character and is the shortest.</p>\n<p>$\\beta$ gains partial double-bond character, so it is shorter than an ordinary $\\ce{C-O}$ single bond.</p>\n<p>$\\gamma$ takes no part in the resonance and remains a pure $\\ce{C-O}$ single bond, so it is the longest.</p>\n<p>Bond length order: $\\alpha &lt; \\beta &lt; \\gamma$.</p>\n<p>Hence, the correct option is (B).</p>"
              },
              "hi": {
                "direction": null,
                "comprehension": null,
                "content": "<p>नीचे मेथिल ऐसीटेट की संरचना तीन भिन्न $\\alpha, \\beta$ और $\\gamma$ कार्बन-ऑक्सीजन आबन्धों से दिखायी गयी है।</p>\n<p><img alt=\"JEE Main 2026 (Online) 6th April Evening Shift Chemistry - Basics of Organic Chemistry Question 25 Hindi\" src=\"https://app-content.cdn.examgoal.net/fly/@width/image/6y3zli1mnt37ry9/16636331-dc2f-4918-a42d-8e390fdedcfa/afca2b10-34f5-11f1-a0ba-554d230e3732/file-6y3zli1mnt37rya.png?format=png\" data-orsrc=\"https://app-content.cdn.examgoal.net/image/6y3zli1mnt37ry9/16636331-dc2f-4918-a42d-8e390fdedcfa/afca2b10-34f5-11f1-a0ba-554d230e3732/file-6y3zli1mnt37rya.png\" loading=\"lazy\" style=\"max-width:100%;height:auto;display:block;margin:0 auto;max-height:40vh;vertical-align:baseline\"></p>\nइन बन्धों की बंध लम्बाई का सही क्रम है :",
                "options": [
                  {
                    "identifier": "A",
                    "content": "<p>$\\alpha>\\beta>\\gamma$</p>\n"
                  },
                  {
                    "identifier": "B",
                    "content": "<p>$\\alpha<\\beta<\\gamma$</p>\n"
                  },
                  {
                    "identifier": "C",
                    "content": "<p>$\\alpha=\\beta=\\gamma$</p>\n"
                  },
                  {
                    "identifier": "D",
                    "content": "<p>$\\alpha<\\beta=\\gamma$</p>"
                  }
                ],
                "explanation": "<p>मेथिल ऐसीटेट में $\\alpha$, $\\ce{C=O}$ आबन्ध है, $\\beta$ कार्बोनिल कार्बन और एस्टर ऑक्सीजन के बीच का आबन्ध है, तथा $\\gamma$ उस ऑक्सीजन और मेथिल कार्बन के बीच का आबन्ध है।</p>\n<p>एस्टर ऑक्सीजन का एक एकाकी इलेक्ट्रॉन युग्म कार्बोनिल समूह की ओर विस्थानीकृत होता है :</p>\n<p>$$\\ce{CH3-C(=O)-O-CH3 &lt;-> CH3-C(-O^{-})=O^{+}-CH3}$$</p>\n<p>उदासीन पहली संरचना का योगदान अधिक होता है, अतः $\\alpha$ में द्विबन्ध लक्षण का अधिकांश भाग बना रहता है और यह सबसे छोटा है।</p>\n<p>$\\beta$ में आंशिक द्विबन्ध लक्षण आ जाता है, अतः यह सामान्य $\\ce{C-O}$ एकल आबन्ध से छोटा है।</p>\n<p>$\\gamma$ अनुनाद में भाग नहीं लेता और शुद्ध $\\ce{C-O}$ एकल आबन्ध बना रहता है, अतः यह सबसे लम्बा है।</p>\n<p>बंध लम्बाई का क्रम : $\\alpha &lt; \\beta &lt; \\gamma$।</p>\n<p>अतः, सही विकल्प (B) है।</p>"
              }
            },
            "section": [
              "chapter",
              "paper"
            ],
            "subject": "chemistry",
            "timeAllotted": 144000,
            "topic": "electron-displacement-effect",
            "type": "mcq",
            "year": 2026,
            "isOutOfSyllabus": false,
            "isBonus": false,
            "yearKey": "jee-main-2026-online-6th-april-evening-shift",
            "bookmark": {
              "en": {
                "title": "JEE Main 2026 (Online) 6th April Evening Shift",
                "subTitle": "Basics of Organic Chemistry • Chemistry",
                "excerpt": "Shown below is the structure of methyl acetate with three different $\\alpha, \\beta$ and $\\gamma$ carbon - oxygen bonds.\n\nThe correct order of bond lengths of these bonds is :"
              },
              "hi": {
                "title": "JEE Main 2026 (Online) 6th April Evening Shift",
                "subTitle": "Basics of Organic Chemistry • Chemistry",
                "excerpt": "नीचे मेथिल ऐसीटेट की संरचना तीन भिन्न $\\alpha, \\beta$ और $\\gamma$ कार्बन-ऑक्सीजन आबन्धों से दिखायी गयी है।\n\nइन बन्धों की बंध लम्बाई का सही क्रम है :"
              }
            },
            "questionId": "mnsik922",
            "from": "pq"
          },
          {
            "question_id": "mnsik917",
            "chapter": "practical-organic-chemistry",
            "chapterGroup": "organic-chemistry",
            "country": "in",
            "difficulty": "medium",
            "exam": "jee-main",
            "examGroup": "jee",
            "languages": [
              "en",
              "hi"
            ],
            "marks": 4,
            "negMarks": 1,
            "paperId": "jee-main-2026-online-6th-april-evening-shift",
            "paperTitle": "JEE Main 2026 (Online) 6th April Evening Shift",
            "permalink": "pgiven-below-are-two-statements-p-pstatement-i-a-mi-jee-main-chemistry-some-basic-concepts-of-chemistry-jcymuacpkqfy8vz2",
            "question": {
              "en": {
                "comprehension": null,
                "direction": null,
                "content": "<p>Given below are two statements :</p>\n<p><b>Statement I :</b> A mixture of $\\mathrm{C}_{12} \\mathrm{H}_{22} \\mathrm{O}_{11}$ (sugar) and NaCl can be separated by dissolving sugar in alcohol, due to differential solubility.</p>\n<p><b>Statement II :</b> Rose essence from rose petals is seperated by steam distillation due to its high volatility and insolubility in $\\mathrm{H}_2 \\mathrm{O}$.</p>\n<p>In the light of the above statements, choose the correct answer from the options given below :</p>\n",
                "options": [
                  {
                    "identifier": "A",
                    "content": "<p>Both Statement I and Statement II are true</p>\n"
                  },
                  {
                    "identifier": "B",
                    "content": "<p>Both Statement I and Statement II are false</p>\n"
                  },
                  {
                    "identifier": "C",
                    "content": "<p>Statement I is true but Statement II is false</p>\n"
                  },
                  {
                    "identifier": "D",
                    "content": "<p>Statement I is false but Statement II is true</p>"
                  }
                ],
                "explanation": "<p>Sugar dissolves in alcohol, but NaCl (common salt) does not dissolve in alcohol.</p>\n<p>Therefore, the mixture of sugar and salt can be separated using a process called solvent extraction or differential extraction, based on their different solubilities in alcohol.</p>\n<p>Rose essence (essential oil) is volatile with steam, meaning it can evaporate with steam. Hence, it is separated from rose petals by the method of steam distillation.</p>"
              },
              "hi": {
                "direction": null,
                "comprehension": null,
                "content": "<p>नीचे दो कथन दिये गये हैं :</p>\n<p>कथन I : विभेदी विलेयता के कारण, $\\mathrm{C}_{12} \\mathrm{H}_{22} \\mathrm{O}_{11}$ (शर्करा) और NaCl के मिश्रण को ऐल्कोहॉल में शर्करा को घोलकर अलग किया जा सकता है।</p>\n<p>कथन II : गुलाब की पंखुडियों से गुलाब की सुगन्ध के बहुत अधिक वाष्पशीलता तथा जल में अधुलनशीलता के कारण भापीय आसवन द्वारा पृथक किया जाता है।</p>\n<p>उपर्युक्त कथनों के आलोक में, नीचे दिये गये विकल्पों में से सही उत्तर चुनिये :</p>\n",
                "options": [
                  {
                    "identifier": "A",
                    "content": "<p>दोनों कथन I और कथन II सत्य हैं।</p>\n"
                  },
                  {
                    "identifier": "B",
                    "content": "<p>दोनों कथन I और कथन II असत्य हैं।</p>"
                  },
                  {
                    "identifier": "C",
                    "content": "<p>कथन I सत्य है लेकिन कथन II असत्य है।</p>\n"
                  },
                  {
                    "identifier": "D",
                    "content": "<p>कथन I असत्य है लेकिन कथन II सत्य है।</p>\n"
                  }
                ],
                "explanation": "<p>शर्करा एल्कोहॉल में घुल जाती है, परंतु NaCl (साधारण नमक) एल्कोहॉल में नहीं घुलता है।</p>\n<p>अतः, एल्कोहॉल में इनकी भिन्न विलेयता के आधार पर, शर्करा और नमक के मिश्रण को विलायक निष्कर्षण या विभेदी निष्कर्षण नामक प्रक्रिया का उपयोग करके पृथक किया जा सकता है।</p>\n<p>गुलाब का अर्क (आवश्यक तेल) भाप के साथ वाष्पशील होता है, जिसका अर्थ है कि यह भाप के साथ वाष्पीकृत हो सकता है। अतः, इसे भाप आसवन विधि द्वारा गुलाब की पंखुड़ियों से पृथक किया जाता है।</p>"
              }
            },
            "section": [
              "chapter",
              "paper"
            ],
            "subject": "chemistry",
            "timeAllotted": 144000,
            "topic": "chemistry-involved-in-the-preparation-of-organic-and-inorganic-compounds",
            "type": "mcq",
            "year": 2026,
            "isOutOfSyllabus": false,
            "isBonus": false,
            "yearKey": "jee-main-2026-online-6th-april-evening-shift",
            "bookmark": {
              "en": {
                "title": "JEE Main 2026 (Online) 6th April Evening Shift",
                "subTitle": "Practical Organic Chemistry • Chemistry",
                "excerpt": "Given below are two statements :\nStatement I : A mixture of $\\mathrm{C}_{12} \\mathrm{H}_{22} \\mathrm{O}_{11}$ (sugar) and NaCl can be separated by dissolving sugar in alcohol, due to differential solubility.\nStatement II : Rose essence from..."
              },
              "hi": {
                "title": "JEE Main 2026 (Online) 6th April Evening Shift",
                "subTitle": "Practical Organic Chemistry • Chemistry",
                "excerpt": "नीचे दो कथन दिये गये हैं :\nकथन I : विभेदी विलेयता के कारण, $\\mathrm{C}_{12} \\mathrm{H}_{22} \\mathrm{O}_{11}$ (शर्करा) और NaCl के मिश्रण को ऐल्कोहॉल में शर्करा को घोलकर अलग किया जा सकता है।\nकथन II : गुलाब की पंखुडियों से गुलाब की सुगन्ध के ब..."
              }
            },
            "questionId": "mnsik917",
            "from": "pq"
          },
          {
            "question_id": "mnsik908",
            "chapter": "coordination-compounds",
            "chapterGroup": "inorganic-chemistry",
            "country": "in",
            "difficulty": "medium",
            "exam": "jee-main",
            "examGroup": "jee",
            "languages": [
              "en",
              "hi"
            ],
            "marks": 4,
            "negMarks": 1,
            "paperId": "jee-main-2026-online-6th-april-evening-shift",
            "paperTitle": "JEE Main 2026 (Online) 6th April Evening Shift",
            "permalink": "pwhich-of-the-following-sequences-of-hybridisation-geomet-jee-main-chemistry-some-basic-concepts-of-chemistry-wjyobcb7aae8yetx",
            "question": {
              "en": {
                "comprehension": null,
                "direction": null,
                "content": "<p>Which of the following sequences of hybridisation, geometry and magnetic nature are correct for the given coordination compounds?</p>\n<p>A. $\\left[\\mathrm{NiCl}_4\\right]^{2-}-\\mathrm{sp}^3$, tetrahedral, paramagnetic</p>\n<p>B. $\\left[\\mathrm{Ni}\\left(\\mathrm{NH}_3\\right)_6\\right]^{2+}-\\mathrm{sp}^3 \\mathrm{~d}^2$, octahedral, paramagnetic</p>\n<p>C. $\\left[\\mathrm{Ni}(\\mathrm{CO})_4\\right]-\\mathrm{sp}^3$, tetrahedral, paramagnetic</p>\n<p>D. $\\left[\\mathrm{Ni}(\\mathrm{CN})_4\\right]^{2-}-\\mathrm{dsp}^2$, square planar, diamagnetic</p>\n<p>Choose the correct answer from the options given below :</p>",
                "options": [
                  {
                    "identifier": "A",
                    "content": "<p>A, B, C and D</p>\n"
                  },
                  {
                    "identifier": "B",
                    "content": "<p>B, C and D only</p>\n"
                  },
                  {
                    "identifier": "C",
                    "content": "<p>A, C and D only</p>\n"
                  },
                  {
                    "identifier": "D",
                    "content": "<p>A, B and D only</p>"
                  }
                ],
                "explanation": "<p>Ni ($Z = 28$) is $[\\text{Ar}]3d^{8}4s^{2}$, so $\\ce{Ni^2+}$ is $3d^{8}$.</p>\n<p>A. $\\ce{[NiCl4]^2-}$: $\\ce{Cl-}$ is a weak field ligand, so $3d^{8}$ keeps 2 unpaired electrons and the $4s$ and $4p$ orbitals give $sp^{3}$: tetrahedral and paramagnetic. Statement A is correct.</p>\n<img alt=\"JEE Main 2026 (Online) 6th April Evening Shift Chemistry - Coordination Compounds Question 23 English Explanation 1\" src=\"https://app-content.cdn.examgoal.net/fly/@width/image/jaoe38c1mobq9i44/cc7f0963-03b5-4d9d-b2a0-d9cf53dc7b2b/ed780b40-3f35-11f1-8907-9d59f06ca3d8/file-jaoe38c1mobq9i45.png?format=png\" data-orsrc=\"https://app-content.cdn.examgoal.net/image/jaoe38c1mobq9i44/cc7f0963-03b5-4d9d-b2a0-d9cf53dc7b2b/ed780b40-3f35-11f1-8907-9d59f06ca3d8/file-jaoe38c1mobq9i45.png\" loading=\"lazy\" style=\"max-width:100%;height:auto;display:block;margin:0 auto;max-height:40vh;vertical-align:baseline\">\n<p>B. $\\ce{[Ni(NH3)6]^2+}$: even after pairing, a $3d^{8}$ ion can vacate only one $3d$ orbital, so six ligand pairs must use $4s$, $4p$ and two $4d$ orbitals: $sp^{3}d^{2}$, octahedral, $t_{2g}^{6}e_g^{2}$ with 2 unpaired electrons, paramagnetic. Statement B is correct.</p>\n<p>C. $\\ce{[Ni(CO)4]}$: the strong field ligand CO makes $\\ce{Ni^0}$ $3d^{10}4s^{0}$, and the $4s$ and $4p$ orbitals give $sp^{3}$, tetrahedral, with no unpaired electron, so the complex is diamagnetic. Statement C is incorrect.</p>\n<img alt=\"JEE Main 2026 (Online) 6th April Evening Shift Chemistry - Coordination Compounds Question 23 English Explanation 2\" src=\"https://app-content.cdn.examgoal.net/fly/@width/image/jaoe38c1mobq9jth/d1ee0a7d-526e-431b-b51c-2be16f97e446/eec91c50-3f35-11f1-8907-9d59f06ca3d8/file-jaoe38c1mobq9jti.png?format=png\" data-orsrc=\"https://app-content.cdn.examgoal.net/image/jaoe38c1mobq9jth/d1ee0a7d-526e-431b-b51c-2be16f97e446/eec91c50-3f35-11f1-8907-9d59f06ca3d8/file-jaoe38c1mobq9jti.png\" loading=\"lazy\" style=\"max-width:100%;height:auto;display:block;margin:0 auto;max-height:40vh;vertical-align:baseline\">\n<p>D. $\\ce{[Ni(CN)4]^2-}$: the strong field ligand $\\ce{CN-}$ pairs the eight $3d$ electrons into four orbitals, leaving one $3d$ orbital for $dsp^{2}$ hybridisation: square planar and diamagnetic. Statement D is correct.</p>\n<img alt=\"JEE Main 2026 (Online) 6th April Evening Shift Chemistry - Coordination Compounds Question 23 English Explanation 3\" src=\"https://app-content.cdn.examgoal.net/fly/@width/image/jaoe38c1mobq9kza/23bb4aca-5d21-4a24-8649-858ba8dbf4d8/efaec160-3f35-11f1-8907-9d59f06ca3d8/file-jaoe38c1mobq9kzb.png?format=png\" data-orsrc=\"https://app-content.cdn.examgoal.net/image/jaoe38c1mobq9kza/23bb4aca-5d21-4a24-8649-858ba8dbf4d8/efaec160-3f35-11f1-8907-9d59f06ca3d8/file-jaoe38c1mobq9kzb.png\" loading=\"lazy\" style=\"max-width:100%;height:auto;display:block;margin:0 auto;max-height:40vh;vertical-align:baseline\">\n<p>Statements A, B and D are correct.</p>\n<p>Hence, the correct option is (D).</p>"
              },
              "hi": {
                "direction": null,
                "comprehension": null,
                "content": "<p>निम्नलिखित में से किसमें उपसहसंयोजन यौगिकों का संकरण, ज्यामिति तथा चुम्बकीय प्रकृति का सही क्रम है ?</p>\n<p>A. $\\left[\\mathrm{NiCl}_4\\right]^{2-}-\\mathrm{sp}^3$, चतुष्फलकीय, अनुचुम्बकीय</p>\n<p>B. $\\left[\\mathrm{Ni}\\left(\\mathrm{NH}_3\\right)_6\\right]^{2+}-\\mathrm{sp}^3 \\mathrm{~d}^2$, अष्टफलकीय, अनुचुम्बकीय</p>\n<p>C. $\\left[\\mathrm{Ni}(\\mathrm{CO})_4\\right]-\\mathrm{sp}^3$, चतुष्फलकीय, अनुचुम्बकीय</p>\n<p>D. $\\left[\\mathrm{Ni}(\\mathrm{CN})_4\\right]^{2-}-\\mathrm{dsp}^2$, वर्ग समतलीय, प्रतिचुम्बकीय</p>\n<p>नीचे दिये गये विकल्पों में से सही उत्तर चुनें :</p>\n",
                "options": [
                  {
                    "identifier": "A",
                    "content": "<p>A, B, C और D</p>\n"
                  },
                  {
                    "identifier": "B",
                    "content": "<p>केवल $\\mathrm{B}, \\mathrm{C}$ और D</p>\n\n"
                  },
                  {
                    "identifier": "C",
                    "content": "<p>केवल $\\mathrm{A}, \\mathrm{C}$ और D</p>"
                  },
                  {
                    "identifier": "D",
                    "content": "<p>केवल $\\mathrm{A}, \\mathrm{B}$ और D</p>"
                  }
                ],
                "explanation": "<p>Ni ($Z = 28$) का विन्यास $[\\text{Ar}]3d^{8}4s^{2}$ है, अतः $\\ce{Ni^2+}$ का विन्यास $3d^{8}$ है।</p>\n<p>A. $\\ce{[NiCl4]^2-}$: $\\ce{Cl-}$ दुर्बल क्षेत्र लिगन्ड है, अतः $3d^{8}$ में 2 अयुग्मित इलेक्ट्रॉन बने रहते हैं और $4s$ तथा $4p$ कक्षक $sp^{3}$ देते हैं: चतुष्फलकीय और अनुचुंबकीय। अतः कथन A सही है।</p>\n<img alt=\"JEE Main 2026 (Online) 6th April Evening Shift Chemistry - Coordination Compounds Question 23 Hindi Explanation 1\" src=\"https://app-content.cdn.examgoal.net/fly/@width/image/jaoe38c1mobq9i44/cc7f0963-03b5-4d9d-b2a0-d9cf53dc7b2b/ed780b40-3f35-11f1-8907-9d59f06ca3d8/file-jaoe38c1mobq9i45.png?format=png\" data-orsrc=\"https://app-content.cdn.examgoal.net/image/jaoe38c1mobq9i44/cc7f0963-03b5-4d9d-b2a0-d9cf53dc7b2b/ed780b40-3f35-11f1-8907-9d59f06ca3d8/file-jaoe38c1mobq9i45.png\" loading=\"lazy\" style=\"max-width:100%;height:auto;display:block;margin:0 auto;max-height:40vh;vertical-align:baseline\">\n<p>B. $\\ce{[Ni(NH3)6]^2+}$: युग्मन के बाद भी $3d^{8}$ आयन केवल एक $3d$ कक्षक रिक्त कर सकता है, इसलिए छह लिगन्ड युग्मों को $4s$, $4p$ तथा दो $4d$ कक्षकों का उपयोग करना पड़ता है: $sp^{3}d^{2}$, अष्टफलकीय, $t_{2g}^{6}e_g^{2}$ जिसमें 2 अयुग्मित इलेक्ट्रॉन हैं, अनुचुंबकीय। अतः कथन B सही है।</p>\n<p>C. $\\ce{[Ni(CO)4]}$: प्रबल क्षेत्र लिगन्ड CO $\\ce{Ni^0}$ को $3d^{10}4s^{0}$ बना देता है, और $4s$ तथा $4p$ कक्षक $sp^{3}$, चतुष्फलकीय, देते हैं, जिसमें कोई अयुग्मित इलेक्ट्रॉन नहीं है, अतः संकुल प्रतिचुंबकीय है। अतः कथन C गलत है।</p>\n<img alt=\"JEE Main 2026 (Online) 6th April Evening Shift Chemistry - Coordination Compounds Question 23 Hindi Explanation 2\" src=\"https://app-content.cdn.examgoal.net/fly/@width/image/jaoe38c1mobq9jth/d1ee0a7d-526e-431b-b51c-2be16f97e446/eec91c50-3f35-11f1-8907-9d59f06ca3d8/file-jaoe38c1mobq9jti.png?format=png\" data-orsrc=\"https://app-content.cdn.examgoal.net/image/jaoe38c1mobq9jth/d1ee0a7d-526e-431b-b51c-2be16f97e446/eec91c50-3f35-11f1-8907-9d59f06ca3d8/file-jaoe38c1mobq9jti.png\" loading=\"lazy\" style=\"max-width:100%;height:auto;display:block;margin:0 auto;max-height:40vh;vertical-align:baseline\">\n<p>D. $\\ce{[Ni(CN)4]^2-}$: प्रबल क्षेत्र लिगन्ड $\\ce{CN-}$ आठों $3d$ इलेक्ट्रॉनों को चार कक्षकों में युग्मित कर देता है, जिससे एक $3d$ कक्षक $dsp^{2}$ संकरण के लिए बचता है: वर्ग समतलीय और प्रतिचुंबकीय। अतः कथन D सही है।</p>\n<img alt=\"JEE Main 2026 (Online) 6th April Evening Shift Chemistry - Coordination Compounds Question 23 Hindi Explanation 3\" src=\"https://app-content.cdn.examgoal.net/fly/@width/image/jaoe38c1mobq9kza/23bb4aca-5d21-4a24-8649-858ba8dbf4d8/efaec160-3f35-11f1-8907-9d59f06ca3d8/file-jaoe38c1mobq9kzb.png?format=png\" data-orsrc=\"https://app-content.cdn.examgoal.net/image/jaoe38c1mobq9kza/23bb4aca-5d21-4a24-8649-858ba8dbf4d8/efaec160-3f35-11f1-8907-9d59f06ca3d8/file-jaoe38c1mobq9kzb.png\" loading=\"lazy\" style=\"max-width:100%;height:auto;display:block;margin:0 auto;max-height:40vh;vertical-align:baseline\">\n<p>कथन A, B और D सही हैं।</p>\n<p>अतः, सही विकल्प (D) है।</p>"
              }
            },
            "section": [
              "chapter",
              "paper"
            ],
            "subject": "chemistry",
            "timeAllotted": 144000,
            "topic": "warners-theory-and-valence-bond-theory",
            "type": "mcq",
            "year": 2026,
            "isOutOfSyllabus": false,
            "isBonus": false,
            "yearKey": "jee-main-2026-online-6th-april-evening-shift",
            "bookmark": {
              "en": {
                "title": "JEE Main 2026 (Online) 6th April Evening Shift",
                "subTitle": "Coordination Compounds • Chemistry",
                "excerpt": "Which of the following sequences of hybridisation, geometry and magnetic nature are correct for the given coordination compounds?\nA. $\\left[\\mathrm{NiCl}_4\\right]^{2-}-\\mathrm{sp}^3$, tetrahedral, paramagnetic\nB. $\\left[\\mathrm{Ni}\\left(\\ma..."
              },
              "hi": {
                "title": "JEE Main 2026 (Online) 6th April Evening Shift",
                "subTitle": "Coordination Compounds • Chemistry",
                "excerpt": "निम्नलिखित में से किसमें उपसहसंयोजन यौगिकों का संकरण, ज्यामिति तथा चुम्बकीय प्रकृति का सही क्रम है ?\nA. $\\left[\\mathrm{NiCl}_4\\right]^{2-}-\\mathrm{sp}^3$, चतुष्फलकीय, अनुचुम्बकीय\nB. $\\left[\\mathrm{Ni}\\left(\\mathrm{NH}_3\\right)_6\\right]^{2+}..."
              }
            },
            "questionId": "mnsik908",
            "from": "pq"
          },
          {
            "question_id": "mnsik8zf",
            "chapter": "d-and-f-block-elements",
            "chapterGroup": "inorganic-chemistry",
            "country": "in",
            "difficulty": "medium",
            "exam": "jee-main",
            "examGroup": "jee",
            "languages": [
              "en",
              "hi"
            ],
            "marks": 4,
            "negMarks": 1,
            "paperId": "jee-main-2026-online-6th-april-evening-shift",
            "paperTitle": "JEE Main 2026 (Online) 6th April Evening Shift",
            "permalink": "pthe-correct-order-of-first-leftdeltai-mathrmh1r-jee-main-chemistry-some-basic-concepts-of-chemistry-ojygawcl1wgz2a3h",
            "question": {
              "en": {
                "comprehension": null,
                "direction": null,
                "content": "<p>The correct order of first $\\left(\\Delta_i \\mathrm{H}_1\\right)$ and second $\\left(\\Delta_i \\mathrm{H}_2\\right)$ ionisation enthalpy values of Cr and Mn are :</p>\n<p>A. $\\Delta_i \\mathrm{H}_1: \\mathrm{Cr}>\\mathrm{Mn}$</p>\n<p>B. $\\Delta_i \\mathrm{H}_2: \\mathrm{Cr}>\\mathrm{Mn}$</p>\n<p>C. $\\Delta_i \\mathrm{H}_1: \\mathrm{Mn}>\\mathrm{Cr}$</p>\n<p>D. $\\Delta_i \\mathrm{H}_2: \\mathrm{Mn}>\\mathrm{Cr}$</p>\n<p>Choose the correct answer from the options given below :</p>",
                "options": [
                  {
                    "identifier": "A",
                    "content": "<p>A and B only</p>\n"
                  },
                  {
                    "identifier": "B",
                    "content": "<p>B and C only</p>\n"
                  },
                  {
                    "identifier": "C",
                    "content": "<p>A and D only</p>\n"
                  },
                  {
                    "identifier": "D",
                    "content": "<p>C and D only</p>"
                  }
                ],
                "explanation": "<ul>\n<li><p><strong>Cr (Z = 24):</strong>  </p>\n<p>Ground state configuration:  </p>\n<p>$$\\mathrm{Cr}: [\\mathrm{Ar}]\\,3d^5\\,4s^1$$  </p>\n<p>(due to extra stability of half-filled $3d^5$ and $4s^1$ configuration)</p></li>\n<li><p><strong>Mn (Z = 25):</strong>  </p>\n<p>Ground state configuration:  </p>\n<p>$$\\mathrm{Mn}: [\\mathrm{Ar}]\\,3d^5\\,4s^2$$  </p></li>\n</ul>\n\n<h3>First ionisation enthalpy, $\\Delta_i H_1$</h3>\n<p>In the first ionisation process:</p>\n<ul>\n<li><p><strong>Cr:</strong>  </p>\n<p>$$\\mathrm{Cr} \\rightarrow \\mathrm{Cr}^+ + e^-$$  </p>\n<p>After removal of one 4s electron:  </p>\n<p>$$\\mathrm{Cr}^+: [\\mathrm{Ar}]\\,3d^5$$ (a very stable half-filled configuration)</p></li>\n<li><p><strong>Mn:</strong>  </p>\n<p>$$\\mathrm{Mn} \\rightarrow \\mathrm{Mn}^+ + e^-$$  </p>\n<p>After removal of one 4s electron:  </p>\n<p>$$\\mathrm{Mn}^+: [\\mathrm{Ar}]\\,3d^5\\,4s^1$$ (not as stable as half-filled 3d⁵ only)</p></li>\n</ul>\n<p>Because the resulting $\\mathrm{Cr}^+$ ion is particularly stable, <strong>less energy is required to form $\\mathrm{Cr}^+$</strong>, i.e.</p>\n<p>$ \\Delta_i H_1(\\mathrm{Cr}) < \\Delta_i H_1(\\mathrm{Mn}) $</p>\n<p>Thus,</p>\n<p><strong>Correct order for first ionisation enthalpy:</strong>  </p>\n<p>$ \\Delta_i H_1: \\mathrm{Mn} > \\mathrm{Cr} $</p>\n<p>(Corresponds to option <strong>C</strong>.)</p>\n\n<h3>Second ionisation enthalpy, $\\Delta_i H_2$</h3>\n<p>Now, let us remove the second electron.</p>\n<ul>\n<li><p><strong>Cr:</strong>  </p>\n<p>From the already stable $\\mathrm{Cr}^+$ ($[Ar]\\,3d^5$):  </p>\n<p>$$\\mathrm{Cr}^+ \\rightarrow \\mathrm{Cr}^{2+} + e^-$$  </p>\n<p>After this, $\\mathrm{Cr}^{2+}$ becomes:  </p>\n<p>$$[Ar]\\,3d^4$$ — less stable.  </p>\n<p>Therefore, it requires <strong>a large amount of energy</strong> to remove this second electron.</p></li>\n<li><p><strong>Mn:</strong>  </p>\n<p>From $\\mathrm{Mn}^+$ ($[Ar]\\,3d^5\\,4s^1$):  </p>\n<p>$$\\mathrm{Mn}^+ \\rightarrow \\mathrm{Mn}^{2+} + e^-$$  </p>\n<p>After this, $\\mathrm{Mn}^{2+}$ becomes:  </p>\n<p>$$[Ar]\\,3d^5$$ — a stable half-filled configuration.  </p>\n<p>Thus, <strong>less energy</strong> is needed for the second ionisation.</p></li>\n</ul>\n<p>Hence,</p>\n<p>$ \\Delta_i H_2(\\mathrm{Cr}) > \\Delta_i H_2(\\mathrm{Mn}) $</p>\n<p>which corresponds to option <strong>B</strong>.</p>\n\n<h3>Combine results</h3>\n<ul>\n<li><p>$\\Delta_i H_1$: Mn &gt; Cr  → option <strong>C</strong>  </p></li>\n<li><p>$\\Delta_i H_2$: Cr &gt; Mn  → option <strong>B</strong></p></li>\n</ul>\n<p>Therefore, the correct combination is:</p>\n<p>$ \\boxed{\\text{B and C only}} $</p>\n\n<p><strong>Final Answer:</strong> <strong>Option B</strong></p>"
              },
              "hi": {
                "direction": null,
                "comprehension": null,
                "content": "<p>Cr और Mn के प्रथम $\\left(\\Delta_i \\mathrm{H}_1\\right)$ और द्वितीय $\\left(\\Delta_i \\mathrm{H}_2\\right)$ आयनन एन्थैल्पी का सही क्रम है :</p>\n<p>A. $ \\Delta_i \\mathrm{H}_1: \\mathrm{Cr}>\\mathrm{Mn}$</p>\n<p>B. $\\Delta_i \\mathrm{H}_2: \\mathrm{Cr}>\\mathrm{Mn}$</p>\n<p>C. $\\Delta_i \\mathrm{H}_1: \\mathrm{Mn}>\\mathrm{Cr}$</p>\n<p>D. $\\Delta_i \\mathrm{H}_2: \\mathrm{Mn}>\\mathrm{Cr}$</p>\n<p>नीचे दिये गये विकल्पों में से सही उत्तर चुनिये :</p>\n",
                "options": [
                  {
                    "identifier": "A",
                    "content": "<p>केवल A और B</p>\n\n"
                  },
                  {
                    "identifier": "B",
                    "content": "<p>केवल B और C</p>"
                  },
                  {
                    "identifier": "C",
                    "content": "<p>केवल A और D</p>"
                  },
                  {
                    "identifier": "D",
                    "content": "<p>केवल C और D</p>"
                  }
                ],
                "explanation": "<ul>\n<li><p><strong>Cr (Z = 24):</strong>  </p>\n<p>मूल अवस्था विन्यास:  </p>\n<p>$$\\mathrm{Cr}: [\\mathrm{Ar}]\\,3d^5\\,4s^1$$  </p>\n<p>(अर्ध-पूरित $3d^5$ और $4s^1$ विन्यास के अतिरिक्त स्थायित्व के कारण)</p></li>\n<li><p><strong>Mn (Z = 25):</strong>  </p>\n<p>मूल अवस्था विन्यास:  </p>\n<p>$$\\mathrm{Mn}: [\\mathrm{Ar}]\\,3d^5\\,4s^2$$  </p></li>\n</ul>\n\n<h3>प्रथम आयनन एन्थैल्पी, $\\Delta_i H_1$</h3>\n<p>प्रथम आयनन प्रक्रिया में:</p>\n<ul>\n<li><p><strong>Cr:</strong>  </p>\n<p>$$\\mathrm{Cr} \\rightarrow \\mathrm{Cr}^+ + e^-$$  </p>\n<p>एक 4s इलेक्ट्रॉन के निष्कासन के बाद:  </p>\n<p>$$\\mathrm{Cr}^+: [\\mathrm{Ar}]\\,3d^5$$ (एक अत्यधिक स्थायी अर्ध-पूरित विन्यास)</p></li>\n<li><p><strong>Mn:</strong>  </p>\n<p>$$\\mathrm{Mn} \\rightarrow \\mathrm{Mn}^+ + e^-$$  </p>\n<p>एक 4s इलेक्ट्रॉन के निष्कासन के बाद:  </p>\n<p>$$\\mathrm{Mn}^+: [\\mathrm{Ar}]\\,3d^5\\,4s^1$$ (केवल अर्ध-पूरित 3d⁵ जितना स्थायी नहीं)</p></li>\n</ul>\n<p>चूँकि परिणामी $\\mathrm{Cr}^+$ आयन अत्यधिक स्थायी होता है, इसलिए <strong>$\\mathrm{Cr}^+$ बनाने के लिए कम ऊर्जा की आवश्यकता होती है</strong>, अर्थात्</p>\n<p>$ \\Delta_i H_1(\\mathrm{Cr}) < \\Delta_i H_1(\\mathrm{Mn}) $</p>\n<p>अतः,</p>\n<p><strong>प्रथम आयनन एन्थैल्पी का सही क्रम:</strong>  </p>\n<p>$ \\Delta_i H_1: \\mathrm{Mn} > \\mathrm{Cr} $</p>\n<p>(जो विकल्प <strong>C</strong> के अनुरूप है।)</p>\n\n<h3>द्वितीय आयनन एन्थैल्पी, $\\Delta_i H_2$</h3>\n<p>अब, आइए हम दूसरे इलेक्ट्रॉन को निकालें।</p>\n<ul>\n<li><p><strong>Cr:</strong>  </p>\n<p>पहले से ही स्थायी $\\mathrm{Cr}^+$ ($[Ar]\\,3d^5$) से:  </p>\n<p>$$\\mathrm{Cr}^+ \\rightarrow \\mathrm{Cr}^{2+} + e^-$$  </p>\n<p>इसके बाद, $\\mathrm{Cr}^{2+}$ हो जाता है:  </p>\n<p>$$[Ar]\\,3d^4$$ — कम स्थायी।  </p>\n<p>इसलिए, इस दूसरे इलेक्ट्रॉन को निकालने के लिए <strong>अधिक मात्रा में ऊर्जा</strong> की आवश्यकता होती है।</p></li>\n<li><p><strong>Mn:</strong>  </p>\n<p>$\\mathrm{Mn}^+$ ($[Ar]\\,3d^5\\,4s^1$) से:  </p>\n<p>$$\\mathrm{Mn}^+ \\rightarrow \\mathrm{Mn}^{2+} + e^-$$  </p>\n<p>इसके बाद, $\\mathrm{Mn}^{2+}$ हो जाता है:  </p>\n<p>$$[Ar]\\,3d^5$$ — एक स्थायी अर्ध-पूरित विन्यास।  </p>\n<p>अतः, द्वितीय आयनन के लिए <strong>कम ऊर्जा</strong> की आवश्यकता होती है।</p></li>\n</ul>\n<p>इसलिए,</p>\n<p>$ \\Delta_i H_2(\\mathrm{Cr}) > \\Delta_i H_2(\\mathrm{Mn}) $</p>\n<p>जो विकल्प <strong>B</strong> के अनुरूप है।</p>\n\n<h3>परिणामों का संयोजन</h3>\n<ul>\n<li><p>$\\Delta_i H_1$: Mn &gt; Cr  → विकल्प <strong>C</strong>  </p></li>\n<li><p>$\\Delta_i H_2$: Cr &gt; Mn  → विकल्प <strong>B</strong></p></li>\n</ul>\n<p>अतः, सही संयोजन है:</p>\n<p>$ \\boxed{\\text{केवल B और C}} $</p>\n\n<p><strong>अंतिम उत्तर:</strong> <strong>विकल्प B</strong></p>"
              }
            },
            "section": [
              "chapter",
              "paper"
            ],
            "subject": "chemistry",
            "timeAllotted": 144000,
            "topic": "properties-of-transition-elements",
            "type": "mcq",
            "year": 2026,
            "isOutOfSyllabus": false,
            "isBonus": false,
            "yearKey": "jee-main-2026-online-6th-april-evening-shift",
            "bookmark": {
              "en": {
                "title": "JEE Main 2026 (Online) 6th April Evening Shift",
                "subTitle": "D and F Block Elements • Chemistry",
                "excerpt": "The correct order of first $\\left(\\Delta_i \\mathrm{H}_1\\right)$ and second $\\left(\\Delta_i \\mathrm{H}_2\\right)$ ionisation enthalpy values of Cr and Mn are :\nA. $\\Delta_i \\mathrm{H}_1: \\mathrm{Cr}>\\mathrm{Mn}$\nB. $\\Delta_i \\mathrm{H}_2: \\ma..."
              },
              "hi": {
                "title": "JEE Main 2026 (Online) 6th April Evening Shift",
                "subTitle": "D and F Block Elements • Chemistry",
                "excerpt": "Cr और Mn के प्रथम $\\left(\\Delta_i \\mathrm{H}_1\\right)$ और द्वितीय $\\left(\\Delta_i \\mathrm{H}_2\\right)$ आयनन एन्थैल्पी का सही क्रम है :\nA. $ \\Delta_i \\mathrm{H}_1: \\mathrm{Cr}>\\mathrm{Mn}$\nB. $\\Delta_i \\mathrm{H}_2: \\mathrm{Cr}>\\mathrm{Mn}$\n..."
              }
            },
            "questionId": "mnsik8zf",
            "from": "pq"
          },
          {
            "question_id": "mnsik8ye",
            "chapter": "chemical-bonding-and-molecular-structure",
            "chapterGroup": "inorganic-chemistry",
            "country": "in",
            "difficulty": "medium",
            "exam": "jee-main",
            "examGroup": "jee",
            "languages": [
              "en",
              "hi"
            ],
            "marks": 4,
            "negMarks": 1,
            "paperId": "jee-main-2026-online-6th-april-evening-shift",
            "paperTitle": "JEE Main 2026 (Online) 6th April Evening Shift",
            "permalink": "pgiven-below-are-two-statements-p-pstatement-i--m-jee-main-chemistry-some-basic-concepts-of-chemistry-br82ndqtrol4rydv",
            "question": {
              "en": {
                "comprehension": null,
                "direction": null,
                "content": "<p>Given below are two statements :</p>\n<p><b>Statement I :</b> $\\mathrm{F}_2 \\mathrm{O}<\\mathrm{H}_2 \\mathrm{O}<\\mathrm{Cl}_2 \\mathrm{O}$ is the correct trend in terms of bond angle.</p>\n<p><b>Statement II :</b> $\\mathrm{SiF}_4, \\mathrm{SnF}_4$ and $\\mathrm{PbF}_4$ are ionic in nature.</p>\n<p>In the light of the above statements, choose the correct answer from the options given below :</p>",
                "options": [
                  {
                    "identifier": "A",
                    "content": "<p>Both Statement I and Statement II are true</p>\n"
                  },
                  {
                    "identifier": "B",
                    "content": "<p>Both Statement I and Statement II are false</p>\n"
                  },
                  {
                    "identifier": "C",
                    "content": "<p>Statement I is true but Statement II is false</p>\n"
                  },
                  {
                    "identifier": "D",
                    "content": "<p>Statement I is false but Statement II is true</p>"
                  }
                ],
                "explanation": "<p>In $\\ce{F2O}$, $\\ce{H2O}$ and $\\ce{Cl2O}$ the oxygen atom is $sp^3$ hybridised with 2 bp + 2 lp, so the bond angle depends on the bonded atoms.</p>\n<p>In $\\ce{F2O}$ the highly electronegative F atoms draw the bonding pairs away from O, bond pair–bond pair repulsion is small and the angle is about $103^\\circ$.</p>\n<p>In $\\ce{H2O}$ the bonding pairs lie closer to O, so the angle is larger, $104.5^\\circ$.</p>\n<p>In $\\ce{Cl2O}$ the large Cl atoms repel each other and the bonding pairs lie closer to the more electronegative O, so the angle opens to about $111^\\circ$.</p>\n<p>The order $\\ce{F2O} &lt; \\ce{H2O} &lt; \\ce{Cl2O}$ is correct, so Statement I is true.</p>\n<p>Among the group 14 tetrafluorides, $\\ce{SnF4}$ and $\\ce{PbF4}$ are ionic, but $\\ce{SiF4}$ is a covalent molecular gas, so Statement II is false.</p>\n<p>Hence, the correct option is (C).</p>"
              },
              "hi": {
                "direction": null,
                "comprehension": null,
                "content": "<p>नीचे दो कथन दिये गये हैं :</p>\n<p>कथन I: $\\mathrm{F}_2 \\mathrm{O}<\\mathrm{H}_2 \\mathrm{O}<\\mathrm{Cl}_2 \\mathrm{O}$ आबन्ध कोण के संदर्भ से सही प्रवृत्ति में है।</p>\n<p>कथन II : $\\mathrm{SiF}_4, \\mathrm{SnF}_4$ और $\\mathrm{PbF}_4$ आयनिक प्रकृति के हैं।</p>\n<p>उपर्युक्त कथनों के संदर्भ में, नीचे दिये गये विकल्पों में से सही उत्तर चुनिये :</p>\n\n\n\n",
                "options": [
                  {
                    "identifier": "A",
                    "content": "<p>दोनों कथन I और कथन II सत्य हैं।</p>"
                  },
                  {
                    "identifier": "B",
                    "content": "<p>दोनों कथन I और कथन II असत्य हैं।</p>"
                  },
                  {
                    "identifier": "C",
                    "content": "<p>कथन I सत्य है लेकिन कथन II असत्य है।</p>"
                  },
                  {
                    "identifier": "D",
                    "content": "<p>कथन I असत्य है लेकिन कथन II सत्य है।</p>"
                  }
                ],
                "explanation": "<p>$\\ce{F2O}$, $\\ce{H2O}$ और $\\ce{Cl2O}$ में ऑक्सीजन परमाणु $sp^3$ संकरित है जिसमें 2 आबन्ध युग्म + 2 एकाकी युग्म होते हैं, अतः आबन्ध कोण बंधित परमाणुओं पर निर्भर करता है।</p>\n<p>$\\ce{F2O}$ में अत्यधिक विद्युतऋणात्मक F परमाणु आबन्ध युग्मों को O से दूर खींच लेते हैं, आबन्ध युग्म–आबन्ध युग्म प्रतिकर्षण कम होता है और कोण लगभग $103^\\circ$ होता है।</p>\n<p>$\\ce{H2O}$ में आबन्ध युग्म O के अधिक निकट होते हैं, अतः कोण अधिक, $104.5^\\circ$, होता है।</p>\n<p>$\\ce{Cl2O}$ में बड़े Cl परमाणु एक-दूसरे को प्रतिकर्षित करते हैं और आबन्ध युग्म अधिक विद्युतऋणात्मक O के निकट होते हैं, अतः कोण खुलकर लगभग $111^\\circ$ हो जाता है।</p>\n<p>क्रम $\\ce{F2O} &lt; \\ce{H2O} &lt; \\ce{Cl2O}$ सही है, अतः कथन I सत्य है।</p>\n<p>वर्ग 14 के टेट्राफ्लोराइडों में $\\ce{SnF4}$ और $\\ce{PbF4}$ आयनिक हैं, परन्तु $\\ce{SiF4}$ सहसंयोजी आण्विक गैस है, अतः कथन II असत्य है।</p>\n<p>अतः, सही विकल्प (C) है।</p>"
              }
            },
            "section": [
              "chapter",
              "paper"
            ],
            "subject": "chemistry",
            "timeAllotted": 144000,
            "topic": "hybridization-and-vsepr-theory",
            "type": "mcq",
            "year": 2026,
            "isOutOfSyllabus": false,
            "isBonus": false,
            "yearKey": "jee-main-2026-online-6th-april-evening-shift",
            "bookmark": {
              "en": {
                "title": "JEE Main 2026 (Online) 6th April Evening Shift",
                "subTitle": "Chemical Bonding and Molecular Structure • Chemistry",
                "excerpt": "Given below are two statements :\nStatement I : $\\mathrm{F}_2 \\mathrm{O}<\\mathrm{H}_2 \\mathrm{O}<\\mathrm{Cl}_2 \\mathrm{O}$ is the correct trend in terms of bond angle.\nStatement II : $\\mathrm{SiF}_4, \\mathrm{SnF}_4$ and $\\mathrm{PbF}_4$ are ..."
              },
              "hi": {
                "title": "JEE Main 2026 (Online) 6th April Evening Shift",
                "subTitle": "Chemical Bonding and Molecular Structure • Chemistry",
                "excerpt": "नीचे दो कथन दिये गये हैं :\nकथन I: $\\mathrm{F}_2 \\mathrm{O}<\\mathrm{H}_2 \\mathrm{O}<\\mathrm{Cl}_2 \\mathrm{O}$ आबन्ध कोण के संदर्भ से सही प्रवृत्ति में है।\nकथन II : $\\mathrm{SiF}_4, \\mathrm{SnF}_4$ और $\\mathrm{PbF}_4$ आयनिक प्रकृति के हैं।\nउप..."
              }
            },
            "questionId": "mnsik8ye",
            "from": "pq"
          },
          {
            "question_id": "mnsik8xf",
            "chapter": "periodic-table-and-periodicity",
            "chapterGroup": "inorganic-chemistry",
            "country": "in",
            "difficulty": "easy",
            "exam": "jee-main",
            "examGroup": "jee",
            "languages": [
              "en",
              "hi"
            ],
            "marks": 4,
            "negMarks": 1,
            "paperId": "jee-main-2026-online-6th-april-evening-shift",
            "paperTitle": "JEE Main 2026 (Online) 6th April Evening Shift",
            "permalink": "pin-a-period-the-first-ionisation-enthalpy-of-the-element-jee-main-chemistry-some-basic-concepts-of-chemistry-20vzkxznn2ovktwe",
            "question": {
              "en": {
                "comprehension": null,
                "direction": null,
                "content": "<p>In a period, the first ionisation enthalpy of the element at extreme left and the negative electron gain enthalpy of the extreme right element, except noble gases, are respectively.</p>\n",
                "options": [
                  {
                    "identifier": "A",
                    "content": "<p>lowest and lowest</p>\n"
                  },
                  {
                    "identifier": "B",
                    "content": "<p>highest and lowest</p>\n"
                  },
                  {
                    "identifier": "C",
                    "content": "<p>lowest and highest</p>\n"
                  },
                  {
                    "identifier": "D",
                    "content": "<p>highest and highest</p>"
                  }
                ],
                "explanation": "<p>The element on the far left of a period belongs to Group 1. These elements have only one electron in their outermost shell, so they lose this electron easily. Therefore, they have the lowest first ionisation enthalpy (IE).</p>\n<p>The element on the far right of a period, except noble gases, belongs to Group 17 (halogens). These atoms need just one electron to complete their outermost shell, so they strongly attract an extra electron. Hence, they have the most negative value of electron gain enthalpy ($\\Delta \\mathrm{H}_{\\mathrm{eg}}$).</p>"
              },
              "hi": {
                "direction": null,
                "comprehension": null,
                "content": "<p>आवर्त में, सबसे बाएँ तत्व की प्रथम आयनन एन्थैल्पी तथा अक्रिय गैसों को छोड़कर, सबसे दाएँ तत्व की ऋणात्मक इलेक्ट्रॉन लब्धि एन्थैल्पी क्रमशः हैं :</p>\n\n\n",
                "options": [
                  {
                    "identifier": "A",
                    "content": "<p>न्यूनतम और न्यूनतम</p>"
                  },
                  {
                    "identifier": "B",
                    "content": "<p>उच्चतम और न्यूनतम</p>"
                  },
                  {
                    "identifier": "C",
                    "content": "<p>न्यूनतम और उच्चतम</p>"
                  },
                  {
                    "identifier": "D",
                    "content": "<p>उच्चतम और उच्चतम</p>\n"
                  }
                ],
                "explanation": "<p>आवर्त के सबसे बाईं ओर स्थित तत्व वर्ग 1 से संबंधित होता है। इन तत्वों के बाह्यतम कोश में केवल एक इलेक्ट्रॉन होता है, इसलिए ये इस इलेक्ट्रॉन को आसानी से त्याग देते हैं। अतः, इनकी प्रथम आयनन एन्थैल्पी (IE) न्यूनतम होती है।</p>\n<p>उत्कृष्ट गैसों को छोड़कर, आवर्त के सबसे दाईं ओर स्थित तत्व वर्ग 17 (हैलोजन) से संबंधित होता है। इन परमाणुओं को अपना बाह्यतम कोश पूरा करने के लिए केवल एक इलेक्ट्रॉन की आवश्यकता होती है, इसलिए ये एक अतिरिक्त इलेक्ट्रॉन को प्रबलता से आकर्षित करते हैं। इसलिए, इनकी इलेक्ट्रॉन लब्धि एन्थैल्पी ($\\Delta \\mathrm{H}_{\\mathrm{eg}}$) का मान सर्वाधिक ऋणात्मक होता है।</p>"
              }
            },
            "section": [
              "chapter",
              "paper"
            ],
            "subject": "chemistry",
            "timeAllotted": 144000,
            "topic": "periodic-table-and-its-features",
            "type": "mcq",
            "year": 2026,
            "isOutOfSyllabus": false,
            "isBonus": false,
            "tags": [],
            "yearKey": "jee-main-2026-online-6th-april-evening-shift",
            "bookmark": {
              "en": {
                "title": "JEE Main 2026 (Online) 6th April Evening Shift",
                "subTitle": "Periodic Table and Periodicity • Chemistry",
                "excerpt": "In a period, the first ionisation enthalpy of the element at extreme left and the negative electron gain enthalpy of the extreme right element, except noble gases, are respectively.\n"
              },
              "hi": {
                "title": "JEE Main 2026 (Online) 6th April Evening Shift",
                "subTitle": "Periodic Table and Periodicity • Chemistry",
                "excerpt": "आवर्त में, सबसे बाएँ तत्व की प्रथम आयनन एन्थैल्पी तथा अक्रिय गैसों को छोड़कर, सबसे दाएँ तत्व की ऋणात्मक इलेक्ट्रॉन लब्धि एन्थैल्पी क्रमशः हैं :\n\n\n"
              }
            },
            "questionId": "mnsik8xf",
            "from": "pq"
          },
          {
            "question_id": "mnsik8wd",
            "chapter": "electrochemistry",
            "chapterGroup": "physical-chemistry",
            "country": "in",
            "difficulty": "medium",
            "exam": "jee-main",
            "examGroup": "jee",
            "languages": [
              "en",
              "hi"
            ],
            "marks": 4,
            "negMarks": 1,
            "paperId": "jee-main-2026-online-6th-april-evening-shift",
            "paperTitle": "JEE Main 2026 (Online) 6th April Evening Shift",
            "permalink": "pfor-a-general-redox-reactionp-panode-quad-operato-jee-main-chemistry-some-basic-concepts-of-chemistry-ssl1l9jdtkr4de6z",
            "question": {
              "en": {
                "comprehension": null,
                "direction": null,
                "content": "<p>For a general redox reaction</p>\n<p>Anode $\\quad \\operatorname{Red}_1 \\rightarrow \\mathrm{Ox}_1^{\\mathrm{n}_1^{+}}+\\mathrm{n}_1 \\mathrm{e}^{-}$</p>\n<p>Cathode $\\mathrm{O} x_2+\\mathrm{n}_2 \\mathrm{e}^{-} \\rightarrow \\operatorname{Red}_2^{\\mathrm{n}_2-}$</p>\n<p>Which of the following statement is incorrect?</p>",
                "options": [
                  {
                    "identifier": "A",
                    "content": "<p>The overall reaction can be written as $\\mathrm{n}_2 \\operatorname{Red}_1+\\mathrm{n}_1 \\mathrm{O} x_2 \\rightleftharpoons \\mathrm{n}_2 \\mathrm{O} x_1^{\\mathrm{n}_1^{+}}+\\mathrm{n}_1 \\operatorname{Red}_2^{\\mathrm{n}_2^{-}}$</p>"
                  },
                  {
                    "identifier": "B",
                    "content": "<p>The electrons do not appear in the overall reaction because electrons produced at the anode are consumed at the cathode.</p>"
                  },
                  {
                    "identifier": "C",
                    "content": "<img alt=\"JEE Main 2026 (Online) 6th April Evening Shift Chemistry - Electrochemistry Question 14 English Option 3\" src=\"https://app-content.cdn.examgoal.net/fly/@width/image/6y3zli1mnt35jxt/70bf19f2-14bb-4ce7-b968-8a73e184624b/71fb6a10-34f5-11f1-a0ba-554d230e3732/file-6y3zli1mnt35jxu.png?format=png\" data-orsrc=\"https://app-content.cdn.examgoal.net/image/6y3zli1mnt35jxt/70bf19f2-14bb-4ce7-b968-8a73e184624b/71fb6a10-34f5-11f1-a0ba-554d230e3732/file-6y3zli1mnt35jxu.png\" loading=\"lazy\" style=\"max-width:100%;height:auto;display:block;margin:0 auto;max-height:40vh;vertical-align:baseline\">\n<p>Here $n$ is the number of electrons transferred in redox reaction.</p>"
                  },
                  {
                    "identifier": "D",
                    "content": "<p>If the reaction is carried out reversibly, the electrical work done is equal to the ratio of charge and potential difference through which charge is moved.</p>"
                  }
                ],
                "explanation": "<p>Multiplying the anode reaction by $n_2$ and the cathode reaction by $n_1$ makes both involve $n_1 n_2$ electrons; adding them gives $n_2\\,\\text{Red}_1 + n_1\\,\\text{Ox}_2 \\rightleftharpoons n_2\\,\\text{Ox}_1^{n_1+} + n_1\\,\\text{Red}_2^{n_2-}$, so statement (A) is correct.</p>\n<p>The $n_1 n_2$ electrons released at the anode are exactly those taken up at the cathode, so they cancel and do not appear in the overall reaction; statement (B) is correct.</p>\n<p>The Nernst equation $E = E^\\circ - \\dfrac{RT}{nF}\\ln Q$ gives $\\dfrac{E - E^\\circ}{RT/F} = -\\dfrac{1}{n}\\ln Q$, a straight line through the origin whose slope is proportional to $\\dfrac{1}{n}$, as the plot shows for $n = 1, 2, 3$, and $n$ in it stands for the number of electrons transferred in the redox reaction, so statement (C) is correct.</p>\n<p>When the reaction is carried out reversibly, the electrical work is the product of the charge passed and the potential difference through which it moves, $w_\\text{elec} = Q \\times E = nFE_\\text{cell}$, not their ratio; statement (D) is incorrect.</p>\n<p>Hence, the correct option is (D).</p>"
              },
              "hi": {
                "direction": null,
                "comprehension": null,
                "content": "<p>एक सामान्य रिडॉक्स अभिक्रिया के लिए :</p>\n<p>ऐनोड $\\operatorname{Red}_1 \\rightarrow \\mathrm{Ox}_1^{\\mathrm{n}_1^{+}}+\\mathrm{n}_1 \\mathrm{e}^{-}$</p>\n<p>कैथोड $\\mathrm{O} x_2+\\mathrm{n}_2 \\mathrm{e}^{-} \\rightarrow \\operatorname{Red}_2^{\\mathrm{n}_2-}$</p>\n<p>निम्नलिखित में से कौन सा विकल्प सही नहीं है?</p>",
                "options": [
                  {
                    "identifier": "A",
                    "content": "<p>समग्र अभिक्रिया को $\\mathrm{n}_2 \\operatorname{Red}_1+\\mathrm{n}_1 O x_2 \\rightleftharpoons \\mathrm{n}_2 O x_1^{\\mathrm{n}_1^{+}}+\\mathrm{n}_1 \\operatorname{Red}_2^{\\mathrm{n}_2^{-}}$के रूप में लिखा जा सकता है।</p>"
                  },
                  {
                    "identifier": "B",
                    "content": "<p>समग्र अभिक्रिया में इलेक्ट्रॉन शामिल नहीं होते हैं क्योंकि ऐनोड पर उत्पन्न हुए इलेक्ट्रॉन कैथोड में उपभोग हो जाते हैं।</p>"
                  },
                  {
                    "identifier": "C",
                    "content": "<img alt=\"JEE Main 2026 (Online) 6th April Evening Shift Chemistry - Electrochemistry Question 14 Hindi Option 3\" src=\"https://app-content.cdn.examgoal.net/fly/@width/image/6y3zli1mnt35jxt/70bf19f2-14bb-4ce7-b968-8a73e184624b/71fb6a10-34f5-11f1-a0ba-554d230e3732/file-6y3zli1mnt35jxu.png?format=png\" data-orsrc=\"https://app-content.cdn.examgoal.net/image/6y3zli1mnt35jxt/70bf19f2-14bb-4ce7-b968-8a73e184624b/71fb6a10-34f5-11f1-a0ba-554d230e3732/file-6y3zli1mnt35jxu.png\" loading=\"lazy\" style=\"max-width:100%;height:auto;display:block;margin:0 auto;max-height:40vh;vertical-align:baseline\">\n<p>यहाँ n रिडॉक्स अभिक्रिया में स्थानांतरित इलेक्ट्रॉनों की संख्या है।</p>"
                  },
                  {
                    "identifier": "D",
                    "content": "<p>अगर अभिक्रिया उत्क्रमणीयता से करायी जाती है, तो किया गया वैद्युत कार्य आवेश और विभवान्तर के अनुपात के बराबर है, जिसमें से होकर आवेश गुजरता है।</p>"
                  }
                ],
                "explanation": "<p>ऐनोड अभिक्रिया को $n_2$ से और कैथोड अभिक्रिया को $n_1$ से गुणा करने पर दोनों में $n_1 n_2$ इलेक्ट्रॉन सम्मिलित हो जाते हैं; उन्हें जोड़ने पर $n_2\\,\\text{Red}_1 + n_1\\,\\text{Ox}_2 \\rightleftharpoons n_2\\,\\text{Ox}_1^{n_1+} + n_1\\,\\text{Red}_2^{n_2-}$ प्राप्त होता है, अतः कथन (A) सही है।</p>\n<p>ऐनोड पर मुक्त हुए $n_1 n_2$ इलेक्ट्रॉन ठीक वही हैं जो कैथोड पर ग्रहण किए जाते हैं, अतः वे कट जाते हैं और समग्र अभिक्रिया में नहीं आते; कथन (B) सही है।</p>\n<p>नेर्न्स्ट समीकरण $E = E^\\circ - \\dfrac{RT}{nF}\\ln Q$ से $\\dfrac{E - E^\\circ}{RT/F} = -\\dfrac{1}{n}\\ln Q$ प्राप्त होता है, जो मूलबिंदु से गुज़रने वाली सीधी रेखा है जिसकी ढाल $\\dfrac{1}{n}$ के समानुपाती है, जैसा कि आलेख $n = 1, 2, 3$ के लिए दर्शाता है, और इसमें $n$ रिडॉक्स अभिक्रिया में स्थानांतरित इलेक्ट्रॉनों की संख्या को दर्शाता है, अतः कथन (C) सही है।</p>\n<p>जब अभिक्रिया उत्क्रमणीय रूप से कराई जाती है, तो वैद्युत कार्य गुज़रे आवेश और उस विभवान्तर का गुणनफल होता है जिससे होकर वह गुज़रता है, $w_\\text{elec} = Q \\times E = nFE_\\text{cell}$, उनका अनुपात नहीं; कथन (D) गलत है।</p>\n<p>अतः, सही विकल्प (D) है।</p>"
              }
            },
            "section": [
              "chapter",
              "paper"
            ],
            "subject": "chemistry",
            "timeAllotted": 144000,
            "topic": "electrochemical-series-cell-and-their-emf",
            "type": "mcq",
            "year": 2026,
            "isOutOfSyllabus": false,
            "isBonus": false,
            "tags": [],
            "yearKey": "jee-main-2026-online-6th-april-evening-shift",
            "bookmark": {
              "en": {
                "title": "JEE Main 2026 (Online) 6th April Evening Shift",
                "subTitle": "Electrochemistry • Chemistry",
                "excerpt": "For a general redox reaction\nAnode $\\quad \\operatorname{Red}_1 \\rightarrow \\mathrm{Ox}_1^{\\mathrm{n}_1^{+}}+\\mathrm{n}_1 \\mathrm{e}^{-}$\nCathode $\\mathrm{O} x_2+\\mathrm{n}_2 \\mathrm{e}^{-} \\rightarrow \\operatorname{Red}_2^{\\mathrm{n}_2-}$\nW..."
              },
              "hi": {
                "title": "JEE Main 2026 (Online) 6th April Evening Shift",
                "subTitle": "Electrochemistry • Chemistry",
                "excerpt": "एक सामान्य रिडॉक्स अभिक्रिया के लिए :\nऐनोड $\\operatorname{Red}_1 \\rightarrow \\mathrm{Ox}_1^{\\mathrm{n}_1^{+}}+\\mathrm{n}_1 \\mathrm{e}^{-}$\nकैथोड $\\mathrm{O} x_2+\\mathrm{n}_2 \\mathrm{e}^{-} \\rightarrow \\operatorname{Red}_2^{\\mathrm{n}_2-}$\nन..."
              }
            },
            "questionId": "mnsik8wd",
            "from": "pq"
          },
          {
            "question_id": "mnsik8v0",
            "chapter": "ionic-equilibrium",
            "chapterGroup": "physical-chemistry",
            "country": "in",
            "difficulty": "medium",
            "exam": "jee-main",
            "examGroup": "jee",
            "languages": [
              "en",
              "hi"
            ],
            "marks": 4,
            "negMarks": 1,
            "paperId": "jee-main-2026-online-6th-april-evening-shift",
            "paperTitle": "JEE Main 2026 (Online) 6th April Evening Shift",
            "permalink": "pgiven-is-a-concentrated-solution-of-a-weak-electrolyte-a-jee-main-chemistry-some-basic-concepts-of-chemistry-fejubwoycay2i3gb",
            "question": {
              "en": {
                "comprehension": null,
                "direction": null,
                "content": "<p>Given is a concentrated solution of a weak electrolyte $A_x B_y$ of concentration ' $c$ ' and dissociation constant ' K '. The degree of dissociation is given by :</p>",
                "options": [
                  {
                    "identifier": "A",
                    "content": "<p>$$ \\left[\\mathrm{K} \\times \\mathrm{c}^{x+y-1} x^x y^y\\right]^{x+y} $$</p>\n"
                  },
                  {
                    "identifier": "B",
                    "content": "<p>$$ \\left(\\frac{\\mathrm{K}}{\\mathrm{c}^{x+y-1} x^x y^y}\\right)^{\\frac{1}{x+y}} $$</p>\n"
                  },
                  {
                    "identifier": "C",
                    "content": "<p>$$ \\left(\\frac{\\mathrm{c}^{x+y-1} x^x y^y}{\\mathrm{~K}}\\right)^{x+y} $$</p>\n"
                  },
                  {
                    "identifier": "D",
                    "content": "<p>$$ \\left(\\frac{c^{x+y-1} x^x y^y}{\\mathrm{~K}}\\right)^{\\frac{1}{x+y}} $$</p>"
                  }
                ],
                "explanation": "<p>Let the weak electrolyte $ A_xB_y $ dissociate in water as follows:</p>\n<p>$ A_xB_y \\rightleftharpoons xA^{y+} + yB^{x-} $</p>\n<p>Let the initial concentration of $ A_xB_y $ be $ c $, and let the degree of dissociation be $ \\alpha $.</p>\n\n<p>At equilibrium,</p>\n<ul>\n<li><p>Concentration of undissociated $ A_xB_y = c(1 - \\alpha) $</p></li>\n<li><p>Concentration of $ A^{y+} = cx\\alpha $</p></li>\n<li><p>Concentration of $ B^{x-} = cy\\alpha $</p></li>\n</ul>\n\n<p>$ K = \\frac{[A^{y+}]^x [B^{x-}]^y}{[A_xB_y]} $</p>\n<p>Substituting equilibrium concentrations:</p>\n<p>$ K = \\frac{(cx\\alpha)^x (cy\\alpha)^y}{c(1 - \\alpha)} $</p>\n<p>Simplify:</p>\n<p>$ K = c^{x+y-1} x^x y^y \\frac{\\alpha^{x+y}}{1 - \\alpha} $</p>\n\n<p>Since the solution is <em>concentrated</em>, $ \\alpha $ is small, but generally in such problems the expression is kept exact. However, for simplification, at high concentration the term $ (1 - \\alpha) \\approx 1 $ is often used if it is a <em>weak electrolyte</em>.</p>\n<p>So approximately:</p>\n<p>$ K \\approx c^{x+y-1} x^x y^y \\alpha^{x+y} $</p>\n\n<p>$ \\alpha^{x+y} = \\frac{K}{c^{x+y-1} x^x y^y} $</p>\n<p>$ \\alpha = \\left( \\frac{K}{c^{x+y-1} x^x y^y} \\right)^{\\frac{1}{x+y}} $</p>\n\n<p>This matches <strong>Option B</strong>:</p>\n<p>$ \\boxed{\\alpha = \\left( \\frac{K}{c^{x+y-1} x^x y^y} \\right)^{\\frac{1}{x+y}}} $</p>"
              },
              "hi": {
                "direction": null,
                "comprehension": null,
                "content": "<p>' C ' सांद्रता वाले एक दुर्बल विद्युत अपघट्य $\\mathrm{A}_x \\mathrm{~B}_y$ के सांद्र विलयन और वियोजन स्थिरांक ' K ' दिया गया है। वियोजन की मात्रा को निम्नलिखित में से व्यक्त किया जा सकता है :</p>\n\n\n\n",
                "options": [
                  {
                    "identifier": "A",
                    "content": "<p>$\\left[\\mathrm{K} \\times \\mathrm{c}^{x+y-1} x^x y^y\\right]^{x+y}$</p>"
                  },
                  {
                    "identifier": "B",
                    "content": "<p>$\\left(\\frac{\\mathrm{K}}{\\mathrm{c}^{x+y-1} x^x y^y}\\right)^{\\frac{1}{x+y}}$</p>"
                  },
                  {
                    "identifier": "C",
                    "content": "<p>$\\left(\\frac{\\mathrm{c}^{x+y-1} x^x y^y}{\\mathrm{~K}}\\right)^{x+y}$</p>"
                  },
                  {
                    "identifier": "D",
                    "content": "<p>$\\left(\\frac{\\mathrm{c}^{x+y-1} x^x y^y}{\\mathrm{~K}}\\right)^{\\frac{1}{x+y}}$</p>"
                  }
                ],
                "explanation": "<p>माना दुर्बल वैद्युत अपघट्य $ A_xB_y $ जल में निम्नलिखित प्रकार से वियोजित होता है:</p>\n<p>$ A_xB_y \\rightleftharpoons xA^{y+} + yB^{x-} $</p>\n<p>माना $ A_xB_y $ की प्रारंभिक सांद्रता $ c $ है, और वियोजन की मात्रा $ \\alpha $ है।</p>\n\n<p>साम्यावस्था पर,</p>\n<ul>\n<li><p>अवियोजित $ A_xB_y $ की सांद्रता $ = c(1 - \\alpha) $</p></li>\n<li><p>$ A^{y+} $ की सांद्रता $ = cx\\alpha $</p></li>\n<li><p>$ B^{x-} $ की सांद्रता $ = cy\\alpha $</p></li>\n</ul>\n\n<p>$ K = \\frac{[A^{y+}]^x [B^{x-}]^y}{[A_xB_y]} $</p>\n<p>साम्य सांद्रताओं का मान रखने पर:</p>\n<p>$ K = \\frac{(cx\\alpha)^x (cy\\alpha)^y}{c(1 - \\alpha)} $</p>\n<p>सरल करने पर:</p>\n<p>$ K = c^{x+y-1} x^x y^y \\frac{\\alpha^{x+y}}{1 - \\alpha} $</p>\n\n<p>चूँकि विलयन <em>सांद्र</em> है, $ \\alpha $ का मान कम होता है, परंतु सामान्यतः ऐसे प्रश्नों में व्यंजक को सटीक (exact) रखा जाता है। हालाँकि, सरलीकरण के लिए, यदि यह एक <em>दुर्बल वैद्युत अपघट्य</em> है, तो उच्च सांद्रता पर अक्सर $ (1 - \\alpha) \\approx 1 $ पद का उपयोग किया जाता है।</p>\n<p>अतः लगभग:</p>\n<p>$ K \\approx c^{x+y-1} x^x y^y \\alpha^{x+y} $</p>\n\n<p>$ \\alpha^{x+y} = \\frac{K}{c^{x+y-1} x^x y^y} $</p>\n<p>$ \\alpha = \\left( \\frac{K}{c^{x+y-1} x^x y^y} \\right)^{\\frac{1}{x+y}} $</p>\n\n<p>यह <strong>विकल्प B</strong> से मेल खाता है:</p>\n<p>$ \\boxed{\\alpha = \\left( \\frac{K}{c^{x+y-1} x^x y^y} \\right)^{\\frac{1}{x+y}}} $</p>"
              }
            },
            "section": [
              "chapter",
              "paper"
            ],
            "subject": "chemistry",
            "timeAllotted": 144000,
            "topic": "ostwalds-dilution-law-and-concept-of-acid-and-base",
            "type": "mcq",
            "year": 2026,
            "isOutOfSyllabus": false,
            "isBonus": false,
            "tags": [],
            "yearKey": "jee-main-2026-online-6th-april-evening-shift",
            "bookmark": {
              "en": {
                "title": "JEE Main 2026 (Online) 6th April Evening Shift",
                "subTitle": "Ionic Equilibrium • Chemistry",
                "excerpt": "Given is a concentrated solution of a weak electrolyte $A_x B_y$ of concentration ' $c$ ' and dissociation constant ' K '. The degree of dissociation is given by :"
              },
              "hi": {
                "title": "JEE Main 2026 (Online) 6th April Evening Shift",
                "subTitle": "Ionic Equilibrium • Chemistry",
                "excerpt": "' C ' सांद्रता वाले एक दुर्बल विद्युत अपघट्य $\\mathrm{A}_x \\mathrm{~B}_y$ के सांद्र विलयन और वियोजन स्थिरांक ' K ' दिया गया है। वियोजन की मात्रा को निम्नलिखित में से व्यक्त किया जा सकता है :\n\n\n\n"
              }
            },
            "questionId": "mnsik8v0",
            "from": "pq"
          },
          {
            "question_id": "mnsik8u6",
            "chapter": "solutions",
            "chapterGroup": "physical-chemistry",
            "country": "in",
            "difficulty": "hard",
            "exam": "jee-main",
            "examGroup": "jee",
            "languages": [
              "en",
              "hi"
            ],
            "marks": 4,
            "negMarks": 1,
            "paperId": "jee-main-2026-online-6th-april-evening-shift",
            "paperTitle": "JEE Main 2026 (Online) 6th April Evening Shift",
            "permalink": "pgiven-below-are-two-statements-p-pstatement-i-qu-jee-main-chemistry-some-basic-concepts-of-chemistry-unjkuwojd4xxxkwd",
            "question": {
              "en": {
                "comprehension": null,
                "direction": null,
                "content": "<p>Given below are two statements :</p>\n<img alt=\"JEE Main 2026 (Online) 6th April Evening Shift Chemistry - Solutions Question 13 English\" src=\"https://app-content.cdn.examgoal.net/fly/@width/image/6y3zli1mnt31xa2/7cd8513c-6318-4e2c-9d74-b710bd175214/0d0cf1a0-34f5-11f1-a0ba-554d230e3732/file-6y3zli1mnt31xa3.png?format=png\" data-orsrc=\"https://app-content.cdn.examgoal.net/image/6y3zli1mnt31xa2/7cd8513c-6318-4e2c-9d74-b710bd175214/0d0cf1a0-34f5-11f1-a0ba-554d230e3732/file-6y3zli1mnt31xa3.png\" loading=\"lazy\" style=\"max-width:100%;height:auto;display:block;margin:0 auto;max-height:40vh;vertical-align:baseline\">\n<p><b>Statement I :</b> $\\quad \\mathrm{H}_2 \\mathrm{O}$ molecules move from the chamber 1 to chamber 2 .</p>\n<p><b>Statement II :</b> The osmotic pressure of a solution prepared by dissolving 50 mg of potassium sulphate (molar mass $=174 \\mathrm{~g} / \\mathrm{mol}$ ) in 2 L of water (at $27^{\\circ} \\mathrm{C}$ ) is 0.0107 bar. (Given: $\\mathrm{R}=0.083 \\mathrm{dm}^3$ bar $\\mathrm{K}^{-1} \\mathrm{~mol}^{-1}$ and assume complete dissociation of electrolyte)</p>\n<p>In the light of the above statements, choose the correct answer from the options given below :</p>",
                "options": [
                  {
                    "identifier": "A",
                    "content": "<p>Both Statement I and Statement II are true</p>\n"
                  },
                  {
                    "identifier": "B",
                    "content": "<p>Both Statement I and Statement II are false</p>\n"
                  },
                  {
                    "identifier": "C",
                    "content": "<p>Statement I is true but Statement II is false</p>\n"
                  },
                  {
                    "identifier": "D",
                    "content": "<p>Statement I is false but Statement II is true</p>"
                  }
                ],
                "explanation": "<p>In chamber (I), the concentration of solute is calculated as:</p>\n<p>$$C_1 = \\frac{18/180}{0.1} = 1\\, \\text{M}$$</p>\n<p>In chamber (II), the concentration is given by:</p>\n<p>$$C_2 = \\frac{30/180}{250/1000} = \\frac{2}{3}\\, \\text{M}$$</p>\n<p>Since osmotic pressure depends on concentration and $\\pi_1 > \\pi_2$, water will move from the side having lower osmotic pressure (chamber II) to the side having higher osmotic pressure (chamber I).</p>\n<p>Osmotic pressure is calculated using the formula:</p>\n<p>$$\\pi = iCRT$$</p>\n<p>For potassium sulfate $(\\mathrm{K_2SO_4})$, the van’t Hoff factor is $i = 3$.</p>\n<p>So,</p>\n<p>$$\\pi = 3 \\times \\left(\\frac{50 \\times 10^{-3}/174}{2}\\right) \\times 0.083 \\times 300$$</p>\n<p>On solving,</p>\n<p>$$\\pi = 0.0107\\, \\text{bar}$$</p>"
              },
              "hi": {
                "direction": null,
                "comprehension": null,
                "content": "<p>नीचे दो कथन दिए गये हैं :</p>\n<img alt=\"JEE Main 2026 (Online) 6th April Evening Shift Chemistry - Solutions Question 13 Hindi\" src=\"https://app-content.cdn.examgoal.net/fly/@width/image/6y3zli1mnxd2q4p/5bae30d5-c3b6-421e-8230-f2a4785cb21d/6139fb90-374f-11f1-9268-3bd5b7136406/file-6y3zli1mnxd2q4q.png?format=png\" data-orsrc=\"https://app-content.cdn.examgoal.net/image/6y3zli1mnxd2q4p/5bae30d5-c3b6-421e-8230-f2a4785cb21d/6139fb90-374f-11f1-9268-3bd5b7136406/file-6y3zli1mnxd2q4q.png\" loading=\"lazy\" style=\"max-width:100%;height:auto;display:block;margin:0 auto;max-height:40vh;vertical-align:baseline\">\n<p>कथन I: $\\mathrm{H}_2 \\mathrm{O}$ अणु कोष्ठ 1 से कोष्ठ 2 में गति करते हैं।</p>\n<p>कथन II : 50 mg पोटैशियम सल्फेट (मोलर द्रव्यमान $=174 \\mathrm{~g} / \\mathrm{mol}$ ) को 2 L जल ( $27^{\\circ} \\mathrm{C}$ पर) में घोलकर बनाए गए विलयन का परासरण दाब 0.0107 bar है।</p>\n<p>(दिया है : $\\mathrm{R}=0.083 \\mathrm{dm}^3$ bar $\\mathrm{K}^{-1} \\mathrm{~mol}^{-1}$ और मान लीजिये विद्युत अपघट्य का पूर्ण वियोजन हुआ है) उपर्युक्त कथनों के आलोक में, नीचे दिये गये विकल्पों में से सही उत्तर चुनिये :</p>",
                "options": [
                  {
                    "identifier": "A",
                    "content": "<p>दोनों कथन I और कथन II सत्य हैं।</p>\n\n"
                  },
                  {
                    "identifier": "B",
                    "content": "<p>दोनों कथन I और कथन II असत्य हैं।</p>"
                  },
                  {
                    "identifier": "C",
                    "content": "<p>कथन I सत्य है लेकिन कथन II असत्य है।</p>"
                  },
                  {
                    "identifier": "D",
                    "content": "<p>कथन I असत्य है लेकिन कथन II सत्य है।</p>"
                  }
                ],
                "explanation": "<p>कक्ष (I) में, विलेय की सांद्रता की गणना इस प्रकार की जाती है:</p>\n<p>$$C_1 = \\frac{18/180}{0.1} = 1\\, \\text{M}$$</p>\n<p>कक्ष (II) में, सांद्रता निम्न द्वारा दी गई है:</p>\n<p>$$C_2 = \\frac{30/180}{250/1000} = \\frac{2}{3}\\, \\text{M}$$</p>\n<p>चूँकि परासरण दाब सांद्रता पर निर्भर करता है और $\\pi_1 > \\pi_2$ है, इसलिए जल कम परासरण दाब वाले पक्ष (कक्ष II) से उच्च परासरण दाब वाले पक्ष (कक्ष I) की ओर प्रवाहित होगा।</p>\n<p>परासरण दाब की गणना निम्न सूत्र का उपयोग करके की जाती है:</p>\n<p>$$\\pi = iCRT$$</p>\n<p>पोटैशियम सल्फेट $(\\mathrm{K_2SO_4})$ के लिए, वान्ट हॉफ कारक $i = 3$ है।</p>\n<p>अतः,</p>\n<p>$$\\pi = 3 \\times \\left(\\frac{50 \\times 10^{-3}/174}{2}\\right) \\times 0.083 \\times 300$$</p>\n<p>हल करने पर,</p>\n<p>$$\\pi = 0.0107\\, \\text{bar}$$</p>"
              }
            },
            "section": [
              "chapter",
              "paper"
            ],
            "subject": "chemistry",
            "timeAllotted": 144000,
            "topic": "osmotic-pressure",
            "type": "mcq",
            "year": 2026,
            "isOutOfSyllabus": false,
            "isBonus": false,
            "yearKey": "jee-main-2026-online-6th-april-evening-shift",
            "bookmark": {
              "en": {
                "title": "JEE Main 2026 (Online) 6th April Evening Shift",
                "subTitle": "Solutions • Chemistry",
                "excerpt": "Given below are two statements :\n\nStatement I : $\\quad \\mathrm{H}_2 \\mathrm{O}$ molecules move from the chamber 1 to chamber 2 .\nStatement II : The osmotic pressure of a solution prepared by dissolving 50 mg of potassium sulphate (molar mas..."
              },
              "hi": {
                "title": "JEE Main 2026 (Online) 6th April Evening Shift",
                "subTitle": "Solutions • Chemistry",
                "excerpt": "नीचे दो कथन दिए गये हैं :\n\nकथन I: $\\mathrm{H}_2 \\mathrm{O}$ अणु कोष्ठ 1 से कोष्ठ 2 में गति करते हैं।\nकथन II : 50 mg पोटैशियम सल्फेट (मोलर द्रव्यमान $=174 \\mathrm{~g} / \\mathrm{mol}$ ) को 2 L जल ( $27^{\\circ} \\mathrm{C}$ पर) में घोलकर बनाए ग..."
              }
            },
            "questionId": "mnsik8u6",
            "from": "pq"
          },
          {
            "question_id": "mnsik8sz",
            "chapter": "thermodynamics",
            "chapterGroup": "physical-chemistry",
            "country": "in",
            "difficulty": "medium",
            "exam": "jee-main",
            "examGroup": "jee",
            "languages": [
              "en",
              "hi"
            ],
            "marks": 4,
            "negMarks": 1,
            "paperId": "jee-main-2026-online-6th-april-evening-shift",
            "paperTitle": "JEE Main 2026 (Online) 6th April Evening Shift",
            "permalink": "pmatch-list-i-with-list-iip-pgiven-v1-and-v-jee-main-chemistry-some-basic-concepts-of-chemistry-okdx5kiehxnburcp",
            "question": {
              "en": {
                "comprehension": null,
                "direction": null,
                "content": "<p>Match List - I with List - II.</p>\n<p>Given $V_1$ and $V_2$ are initial and final volumes respectively.</p>\n<style type=\"text/css\">\n\n.tg  {border-collapse:collapse;border-spacing:0;}\n\n.tg td{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;\n\n  overflow:hidden;padding:10px 5px;word-break:normal;}\n\n.tg th{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;\n\n  font-weight:normal;overflow:hidden;padding:10px 5px;word-break:normal;}\n\n.tg .tg-c3ow{border-color:inherit;text-align:center;vertical-align:top}\n\n</style>\n<table class=\"tg\"><thead>\n\n  <tr>\n\n    <th class=\"tg-c3ow\" colspan=\"2\">List - I<br>(Isothermal process)</th>\n\n    <th class=\"tg-c3ow\" colspan=\"2\">List - II<br>(Expression)</th>\n\n  </tr></thead>\n\n<tbody>\n\n  <tr>\n\n    <td class=\"tg-c3ow\">A.</td>\n\n    <td class=\"tg-c3ow\">Reversible\nexpansion</td>\n\n    <td class=\"tg-c3ow\">I.</td>\n\n    <td class=\"tg-c3ow\">$$<br>\\mathrm{q}=0<br>$$</td>\n\n  </tr>\n\n  <tr>\n\n    <td class=\"tg-c3ow\">B.</td>\n\n    <td class=\"tg-c3ow\">Free expansion</td>\n\n    <td class=\"tg-c3ow\">II.</td>\n\n    <td class=\"tg-c3ow\">$$<br>\\mathrm{q}=\\mathrm{nRT} \\ln \\frac{\\mathrm{~V}_2}{\\mathrm{~V}_1}<br>$$</td>\n\n  </tr>\n\n  <tr>\n\n    <td class=\"tg-c3ow\">C.</td>\n\n    <td class=\"tg-c3ow\">Irreversible\nCompression</td>\n\n    <td class=\"tg-c3ow\">III.</td>\n\n    <td class=\"tg-c3ow\">$$<br>\\mathrm{w}=-\\mathrm{p}_{\\mathrm{ext}}\\left(\\mathrm{~V}_1-\\mathrm{V}_2\\right)<br>$$</td>\n\n  </tr>\n\n  <tr>\n\n    <td class=\"tg-c3ow\">D.</td>\n\n    <td class=\"tg-c3ow\">Cyclic reversible</td>\n\n    <td class=\"tg-c3ow\">IV.</td>\n\n    <td class=\"tg-c3ow\">$$<br>\\frac{\\mathrm{q}_{\\mathrm{rev}}}{\\mathrm{~T}}=0<br>$$</td>\n\n  </tr>\n\n</tbody>\n\n</table>\n<p>Choose the correct answer from the options given below :</p>",
                "options": [
                  {
                    "identifier": "A",
                    "content": "<p>A-II, B-III, C-I, D-IV</p>\n"
                  },
                  {
                    "identifier": "B",
                    "content": "<p>A-II, B-I, C-IV, D-III</p>\n"
                  },
                  {
                    "identifier": "C",
                    "content": "<p>A-II, B-I, C-III, D-IV</p>\n"
                  },
                  {
                    "identifier": "D",
                    "content": "<p>A-I, B-II, C-III, D-IV</p>"
                  }
                ],
                "explanation": "<p>A. For a reversible isothermal expansion of an ideal gas, $w = -nRT\\ln\\dfrac{V_2}{V_1}$ and $\\Delta U = 0$, so $q = -w = nRT\\ln\\dfrac{V_2}{V_1}$: A-II.</p>\n<p>B. In a free expansion $p_{\\text{ext}} = 0$, so $w = 0$; the process is isothermal, so $\\Delta U = 0$ and therefore $q = 0$: B-I.</p>\n<p>D. In a cyclic process every state function returns to its initial value, so $\\Delta S = \\dfrac{q_{\\text{rev}}}{T} = 0$ for the reversible isothermal cycle: D-IV.</p>\n<p>C. An irreversible compression takes place under a constant external pressure, so its work is the product of $p_{\\text{ext}}$ and the volume change, $w = -p_{\\text{ext}}(V_2 - V_1)$, of magnitude $p_{\\text{ext}}(V_1 - V_2)$. Expression III is the only one in List-II of this form, and it is the one left: C-III.</p>\n<p>The matching is A-II, B-I, C-III, D-IV. Option (A) pairs free expansion with a $p_{\\text{ext}}$ work term, although $p_{\\text{ext}} = 0$ there.</p>\n<p>Hence, the correct option is (C).</p>"
              },
              "hi": {
                "direction": null,
                "comprehension": null,
                "content": "<p>सूची - I का मिलान सूची - II से करिए :</p>\n<p>दिया है : $\\mathrm{V}_1$ और $\\mathrm{V}_2$ क्रमशः प्रारम्भिक और अन्तिम आयतन हैं।</p>\n<style type=\"text/css\">\n\n.tg  {border-collapse:collapse;border-spacing:0;}\n\n.tg td{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;\n\n  overflow:hidden;padding:10px 5px;word-break:normal;}\n\n.tg th{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;\n\n  font-weight:normal;overflow:hidden;padding:10px 5px;word-break:normal;}\n\n.tg .tg-c3ow{border-color:inherit;text-align:center;vertical-align:top}\n\n</style>\n<table class=\"tg\"><thead>\n\n  <tr>\n\n    <th class=\"tg-c3ow\" colspan=\"2\">सूची - I<br>( समतापीय प्रक्रम )</th>\n\n    <th class=\"tg-c3ow\" colspan=\"2\">सूची - II<br>( व्यंजक )</th>\n\n  </tr></thead>\n\n<tbody>\n\n  <tr>\n\n    <td class=\"tg-c3ow\">A.</td>\n\n    <td class=\"tg-c3ow\">उत्क्रमणीय प्रसरण</td>\n\n    <td class=\"tg-c3ow\">I.</td>\n\n    <td class=\"tg-c3ow\">$$<br>q=0<br>$$</td>\n\n  </tr>\n\n  <tr>\n\n    <td class=\"tg-c3ow\">B.</td>\n\n    <td class=\"tg-c3ow\">मुक्त प्रसरण</td>\n\n    <td class=\"tg-c3ow\">II.</td>\n\n    <td class=\"tg-c3ow\">$$<br>\\mathrm{q}=\\mathrm{nRT} \\ln \\frac{\\mathrm{~V}_2}{\\mathrm{~V}_1}<br>$$</td>\n\n  </tr>\n\n  <tr>\n\n    <td class=\"tg-c3ow\">C.</td>\n\n    <td class=\"tg-c3ow\">अनुत्क्रमणीय संकुचन</td>\n\n    <td class=\"tg-c3ow\">III.</td>\n\n    <td class=\"tg-c3ow\">$$<br>\\mathrm{w}=-\\mathrm{p}_{\\mathrm{ext}}\\left(\\mathrm{~V}_1-\\mathrm{V}_2\\right)<br>$$</td>\n\n  </tr>\n\n  <tr>\n\n    <td class=\"tg-c3ow\">D.</td>\n\n    <td class=\"tg-c3ow\">चक्रीय उत्क्रमणीय</td>\n\n    <td class=\"tg-c3ow\">IV.</td>\n\n    <td class=\"tg-c3ow\">$$<br>\\frac{\\mathrm{q}_{\\mathrm{rev}}}{\\mathrm{~T}}=0<br>$$</td>\n\n  </tr>\n\n</tbody></table>\n<p>नीचे दिए गये विकल्पों में से सही उत्तर को चुनिये :</p>",
                "options": [
                  {
                    "identifier": "A",
                    "content": "<p>A-II, B-III, C-I, D-IV</p>\n"
                  },
                  {
                    "identifier": "B",
                    "content": "<p>A-II, B-I, C-IV, D-III</p>"
                  },
                  {
                    "identifier": "C",
                    "content": "<p>A-II, B-I, C-III, D-IV</p>"
                  },
                  {
                    "identifier": "D",
                    "content": "<p>A-I, B-II, C-III, D-IV</p>"
                  }
                ],
                "explanation": "<p>A. आदर्श गैस के उत्क्रमणीय समतापीय प्रसार के लिए $w = -nRT\\ln\\dfrac{V_2}{V_1}$ और $\\Delta U = 0$, अतः $q = -w = nRT\\ln\\dfrac{V_2}{V_1}$: A-II।</p>\n<p>B. मुक्त प्रसार में $p_{\\text{ext}} = 0$, अतः $w = 0$; प्रक्रम समतापीय है, इसलिए $\\Delta U = 0$ और अतः $q = 0$: B-I।</p>\n<p>D. चक्रीय प्रक्रम में प्रत्येक अवस्था फलन अपने प्रारंभिक मान पर लौट आता है, इसलिए उत्क्रमणीय समतापीय चक्र के लिए $\\Delta S = \\dfrac{q_{\\text{rev}}}{T} = 0$: D-IV।</p>\n<p>C. अनुत्क्रमणीय संकुचन स्थिर बाह्य दाब के अंतर्गत होता है, इसलिए उसका कार्य $p_{\\text{ext}}$ और आयतन परिवर्तन का गुणनफल है, $w = -p_{\\text{ext}}(V_2 - V_1)$, जिसका परिमाण $p_{\\text{ext}}(V_1 - V_2)$ है। सूची-II में इस रूप का केवल व्यंजक III ही है, और वही शेष बचता है: C-III।</p>\n<p>मिलान A-II, B-I, C-III, D-IV है। विकल्प (A) मुक्त प्रसार को $p_{\\text{ext}}$ वाले कार्य पद से जोड़ता है, जबकि वहाँ $p_{\\text{ext}} = 0$ है।</p>\n<p>अतः, सही विकल्प (C) है।</p>"
              }
            },
            "section": [
              "chapter",
              "paper"
            ],
            "subject": "chemistry",
            "timeAllotted": 144000,
            "topic": "first-law-of-thermodynamics",
            "type": "mcq",
            "year": 2026,
            "isOutOfSyllabus": false,
            "isBonus": false,
            "yearKey": "jee-main-2026-online-6th-april-evening-shift",
            "bookmark": {
              "en": {
                "title": "JEE Main 2026 (Online) 6th April Evening Shift",
                "subTitle": "Thermodynamics • Chemistry",
                "excerpt": "Match List - I with List - II.\nGiven $V_1$ and $V_2$ are initial and final volumes respectively.\n\n\n.tg  {border-collapse:collapse;border-spacing:0;}\n\n.tg td{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-seri..."
              },
              "hi": {
                "title": "JEE Main 2026 (Online) 6th April Evening Shift",
                "subTitle": "Thermodynamics • Chemistry",
                "excerpt": "सूची - I का मिलान सूची - II से करिए :\nदिया है : $\\mathrm{V}_1$ और $\\mathrm{V}_2$ क्रमशः प्रारम्भिक और अन्तिम आयतन हैं।\n\n\n.tg  {border-collapse:collapse;border-spacing:0;}\n\n.tg td{border-color:black;border-style:solid;border-width:1px;font-f..."
              }
            },
            "questionId": "mnsik8sz",
            "from": "pq"
          },
          {
            "question_id": "mnsik8s3",
            "chapter": "chemical-bonding-and-molecular-structure",
            "chapterGroup": "inorganic-chemistry",
            "country": "in",
            "difficulty": "hard",
            "exam": "jee-main",
            "examGroup": "jee",
            "languages": [
              "en",
              "hi"
            ],
            "marks": 4,
            "negMarks": 1,
            "paperId": "jee-main-2026-online-6th-april-evening-shift",
            "paperTitle": "JEE Main 2026 (Online) 6th April Evening Shift",
            "permalink": "pgiven-below-are-two-statements-p-pstatement-i--the-jee-main-chemistry-some-basic-concepts-of-chemistry-0knarytwpvzrxxbm",
            "question": {
              "en": {
                "comprehension": null,
                "direction": null,
                "content": "<p>Given below are two statements :</p>\n<p><b>Statement I :</b> The number of compounds among $\\mathrm{SO}_2, \\mathrm{SO}_3, \\mathrm{SF}_4, \\mathrm{SF}_6$ and $\\mathrm{H}_2 \\mathrm{~S}$ in which sulphur does not obey the Octet rule is 3 .</p>\n<p><b>Statement II :</b> Among $\\left[\\mathrm{H}_2 \\mathrm{O}, \\mathrm{ClF}_3, \\mathrm{SF}_4\\right],\\left[\\mathrm{NH}_3, \\mathrm{BrF}_5, \\mathrm{SF}_4\\right],\\left[\\mathrm{BrF}_5, \\mathrm{ClF}_3, \\mathrm{XeF}_4\\right]$ and [ $\\mathrm{XeF}_4, \\mathrm{ClF}_3, \\mathrm{H}_2 \\mathrm{O}$ ], the number of sets in which all the molecules have one lone pair of electrons on the central atom is 1 .</p>\n<p>In the light of the above statements, choose the correct answer from the options given below :</p>",
                "options": [
                  {
                    "identifier": "A",
                    "content": "<p>Both Statement I and Statement II are true</p>\n"
                  },
                  {
                    "identifier": "B",
                    "content": "<p>Both Statement I and Statement II are false</p>\n"
                  },
                  {
                    "identifier": "C",
                    "content": "<p>Statement I is true but Statement II is false</p>\n"
                  },
                  {
                    "identifier": "D",
                    "content": "<p>Statement I is false but Statement II is true</p>"
                  }
                ],
                "explanation": "<p>Statement I: the electrons around sulphur are counted from its bonds and lone pairs.</p>\n<p>$\\ce{SO2}$: two $\\ce{S=O}$ double bonds and one lone pair, $4 + 4 + 2 = 10$ electrons.</p>\n<p>$\\ce{SO3}$: three $\\ce{S=O}$ double bonds, $3 \\times 4 = 12$ electrons.</p>\n<p>$\\ce{SF4}$: four $\\ce{S-F}$ bonds and one lone pair, $8 + 2 = 10$ electrons.</p>\n<p>$\\ce{SF6}$: six $\\ce{S-F}$ bonds, $12$ electrons.</p>\n<p>$\\ce{H2S}$: two $\\ce{S-H}$ bonds and two lone pairs, $4 + 4 = 8$ electrons.</p>\n<p>Sulphur exceeds the octet in $\\ce{SO2}$, $\\ce{SO3}$, $\\ce{SF4}$ and $\\ce{SF6}$, that is in 4 compounds, not 3. Statement I is false.</p>\n<p>Statement II: lone pairs on the central atom are $\\ce{H2O}$ 2, $\\ce{NH3}$ 1, $\\ce{ClF3}$ 2 (7 valence electrons, 3 bonds), $\\ce{SF4}$ 1 (6 valence electrons, 4 bonds), $\\ce{BrF5}$ 1 (7 valence electrons, 5 bonds) and $\\ce{XeF4}$ 2 (8 valence electrons, 4 bonds).</p>\n<p>$[\\ce{H2O}, \\ce{ClF3}, \\ce{SF4}]$ has 2, 2, 1; $[\\ce{NH3}, \\ce{BrF5}, \\ce{SF4}]$ has 1, 1, 1; $[\\ce{BrF5}, \\ce{ClF3}, \\ce{XeF4}]$ has 1, 2, 2; $[\\ce{XeF4}, \\ce{ClF3}, \\ce{H2O}]$ has 2, 2, 2.</p>\n<p>Only the set $[\\ce{NH3}, \\ce{BrF5}, \\ce{SF4}]$ has one lone pair on every central atom, so the number of such sets is 1. Statement II is true.</p>\n<p>Hence, the correct option is (D).</p>"
              },
              "hi": {
                "direction": null,
                "comprehension": null,
                "content": "<p>नीचे दो कथन दिए गए हैं :</p>\n<p>कथन I : $\\mathrm{SO}_2, \\mathrm{SO}_3, \\mathrm{SF}_4, \\mathrm{SF}_6$ और $\\mathrm{H}_2 \\mathrm{~S}$ में से उन यौगिकों की संख्या जिसमें सल्फर अष्टक नियम का पालन नहीं करता है, 3 है।</p>\n<p>कथन II : $\\left[\\mathrm{H}_2 \\mathrm{O}, \\mathrm{ClF}_3, \\mathrm{SF}_4\\right],\\left[\\mathrm{NH}_3, \\mathrm{BrF}_5, \\mathrm{SF}_4\\right],\\left[\\mathrm{BrF}_5, \\mathrm{ClF}_3, \\mathrm{XeF}_4\\right]$ और $\\left[\\mathrm{XeF}_4, \\mathrm{ClF}_3, \\mathrm{H}_2 \\mathrm{O}\\right]$ में से, समुच्चयों की संख्या जिनके सभी अणुओं के केन्द्रीय परमाणु पर इलेक्ट्रॉनों का एक एकाकी युग्म है, 1 है।</p>\n<p>उपर्युक्त कथनों के आलोक में, नीचे दिये गये विकल्पों में से सही उत्तर को चुनिये :</p>\n\n\n",
                "options": [
                  {
                    "identifier": "A",
                    "content": "<p>दोनों कथन I और कथन II सत्य हैं।</p>"
                  },
                  {
                    "identifier": "B",
                    "content": "<p>दोनों कथन I और कथन II असत्य हैं।</p>"
                  },
                  {
                    "identifier": "C",
                    "content": "<p>कथन I सत्य है लेकिन कथन II असत्य है।</p>\n"
                  },
                  {
                    "identifier": "D",
                    "content": "<p>कथन I असत्य है लेकिन कथन II सत्य है।</p>"
                  }
                ],
                "explanation": "<p>कथन I : सल्फर के चारों ओर के इलेक्ट्रॉन उसके आबंधों और एकाकी इलेक्ट्रॉन युग्मों से गिने जाते हैं।</p>\n<p>$\\ce{SO2}$ : दो $\\ce{S=O}$ द्वि-आबंध और एक एकाकी इलेक्ट्रॉन युग्म, $4 + 4 + 2 = 10$ इलेक्ट्रॉन।</p>\n<p>$\\ce{SO3}$ : तीन $\\ce{S=O}$ द्वि-आबंध, $3 \\times 4 = 12$ इलेक्ट्रॉन।</p>\n<p>$\\ce{SF4}$ : चार $\\ce{S-F}$ आबंध और एक एकाकी इलेक्ट्रॉन युग्म, $8 + 2 = 10$ इलेक्ट्रॉन।</p>\n<p>$\\ce{SF6}$ : छह $\\ce{S-F}$ आबंध, $12$ इलेक्ट्रॉन।</p>\n<p>$\\ce{H2S}$ : दो $\\ce{S-H}$ आबंध और दो एकाकी इलेक्ट्रॉन युग्म, $4 + 4 = 8$ इलेक्ट्रॉन।</p>\n<p>सल्फर $\\ce{SO2}$, $\\ce{SO3}$, $\\ce{SF4}$ और $\\ce{SF6}$ में अष्टक से अधिक है, अर्थात् 4 यौगिकों में, 3 में नहीं। कथन I असत्य है।</p>\n<p>कथन II : केन्द्रीय परमाणु पर एकाकी इलेक्ट्रॉन युग्म हैं : $\\ce{H2O}$ 2, $\\ce{NH3}$ 1, $\\ce{ClF3}$ 2 (7 संयोजी इलेक्ट्रॉन, 3 आबंध), $\\ce{SF4}$ 1 (6 संयोजी इलेक्ट्रॉन, 4 आबंध), $\\ce{BrF5}$ 1 (7 संयोजी इलेक्ट्रॉन, 5 आबंध) और $\\ce{XeF4}$ 2 (8 संयोजी इलेक्ट्रॉन, 4 आबंध)।</p>\n<p>$[\\ce{H2O}, \\ce{ClF3}, \\ce{SF4}]$ में 2, 2, 1 हैं; $[\\ce{NH3}, \\ce{BrF5}, \\ce{SF4}]$ में 1, 1, 1 हैं; $[\\ce{BrF5}, \\ce{ClF3}, \\ce{XeF4}]$ में 1, 2, 2 हैं; $[\\ce{XeF4}, \\ce{ClF3}, \\ce{H2O}]$ में 2, 2, 2 हैं।</p>\n<p>केवल समुच्चय $[\\ce{NH3}, \\ce{BrF5}, \\ce{SF4}]$ के प्रत्येक केन्द्रीय परमाणु पर एक एकाकी इलेक्ट्रॉन युग्म है, अतः ऐसे समुच्चयों की संख्या 1 है। कथन II सत्य है।</p>\n<p>अतः, सही विकल्प (D) है।</p>"
              }
            },
            "section": [
              "chapter",
              "paper"
            ],
            "subject": "chemistry",
            "timeAllotted": 144000,
            "topic": "lewis-theory",
            "type": "mcq",
            "year": 2026,
            "isOutOfSyllabus": false,
            "isBonus": false,
            "yearKey": "jee-main-2026-online-6th-april-evening-shift",
            "bookmark": {
              "en": {
                "title": "JEE Main 2026 (Online) 6th April Evening Shift",
                "subTitle": "Chemical Bonding and Molecular Structure • Chemistry",
                "excerpt": "Given below are two statements :\nStatement I : The number of compounds among $\\mathrm{SO}_2, \\mathrm{SO}_3, \\mathrm{SF}_4, \\mathrm{SF}_6$ and $\\mathrm{H}_2 \\mathrm{~S}$ in which sulphur does not obey the Octet rule is 3 .\nStatement II : Amo..."
              },
              "hi": {
                "title": "JEE Main 2026 (Online) 6th April Evening Shift",
                "subTitle": "Chemical Bonding and Molecular Structure • Chemistry",
                "excerpt": "नीचे दो कथन दिए गए हैं :\nकथन I : $\\mathrm{SO}_2, \\mathrm{SO}_3, \\mathrm{SF}_4, \\mathrm{SF}_6$ और $\\mathrm{H}_2 \\mathrm{~S}$ में से उन यौगिकों की संख्या जिसमें सल्फर अष्टक नियम का पालन नहीं करता है, 3 है।\nकथन II : $\\left[\\mathrm{H}_2 \\mathrm..."
              }
            },
            "questionId": "mnsik8s3",
            "from": "pq"
          },
          {
            "question_id": "mnsik8r9",
            "chapter": "structure-of-atom",
            "chapterGroup": "physical-chemistry",
            "country": "in",
            "difficulty": "medium",
            "exam": "jee-main",
            "examGroup": "jee",
            "languages": [
              "en",
              "hi"
            ],
            "marks": 4,
            "negMarks": 1,
            "paperId": "jee-main-2026-online-6th-april-evening-shift",
            "paperTitle": "JEE Main 2026 (Online) 6th April Evening Shift",
            "permalink": "pthe-bohr-radius-of-a-hydrogen-like-species-is-7053-pm--jee-main-chemistry-some-basic-concepts-of-chemistry-co5ffcmygvvew0l2",
            "question": {
              "en": {
                "comprehension": null,
                "direction": null,
                "content": "<p>The Bohr radius of a hydrogen like species is 70.53 pm . The species and the stationary state (n) are respectively</p>\n<p>(Given : Hydrogen atom Bohr radius is 52.9 pm )</p>\n",
                "options": [
                  {
                    "identifier": "A",
                    "content": "<p>$\\mathrm{Li}^{2+}, 3$</p>\n"
                  },
                  {
                    "identifier": "B",
                    "content": "<p>$\\mathrm{He}^{+}, 3$</p>\n"
                  },
                  {
                    "identifier": "C",
                    "content": "<p>$\\mathrm{He}^{+}, 2$</p>\n"
                  },
                  {
                    "identifier": "D",
                    "content": "<p>$\\mathrm{Li}^{2+}, 2$</p>"
                  }
                ],
                "explanation": "<p>We know that the radius of any hydrogen-like species is given by the formula:</p>\n<p>$$ r_{\\text{species}} = a_0 \\frac{n^2}{Z} $$</p>\n<p>Here, $ a_0 $ is the Bohr radius of hydrogen (given as 52.9 pm), $ n $ is the principal quantum number, and $ Z $ is the atomic number of the nucleus.</p>\n<p>Substituting the given values:</p>\n<p>$$ 70.53 = 52.9 \\left( \\frac{n^2}{Z} \\right) $$</p>\n<p>Now, divide both sides by 52.9:</p>\n<p>$$ \\frac{n^2}{Z} = \\frac{70.53}{52.9} = 1.33 \\approx \\frac{4}{3} $$</p>\n<p>To make the fraction $ \\frac{n^2}{Z} = \\frac{4}{3} $, we can take $ n = 2 $ (so $ n^2 = 4 $) and $ Z = 3 $.</p>\n<p>Thus, the species is $ \\mathrm{Li}^{2+} $ and the electron is in the $ n = 2 $ energy level.</p>\n<p>$$ \\mathrm{Li}^{2+},\\ n = 2 \\Rightarrow \\frac{4}{3} = 1.33 $$</p>"
              },
              "hi": {
                "direction": null,
                "comprehension": null,
                "content": "<p>हाइड्रोजन जैसे स्पीशीज की बोर त्रिज्या 70.53 pm है। स्पीशीज़ और स्थायी अवस्था $(\\mathrm{n})$ क्रमशः हैं :</p>\n<p>(दिया है : हाइड्रोजन परमाणु की बोर त्रिज्या 52.9 pm है।)</p>\n\n\n\n",
                "options": [
                  {
                    "identifier": "A",
                    "content": "<p>$\\mathrm{Li}^{2+}, 3$</p>"
                  },
                  {
                    "identifier": "B",
                    "content": "<p>$\\mathrm{He}^{+}, 3$</p>"
                  },
                  {
                    "identifier": "C",
                    "content": "<p>$\\mathrm{He}^{+}, 2$</p>"
                  },
                  {
                    "identifier": "D",
                    "content": "<p>$\\mathrm{Li}^{2+}, 2$</p>"
                  }
                ],
                "explanation": "<p>हम जानते हैं कि किसी भी हाइड्रोजन-सदृश स्पीशीज की त्रिज्या निम्नलिखित सूत्र द्वारा दी जाती है:</p>\n<p>$$ r_{\\text{स्पीशीज}} = a_0 \\frac{n^2}{Z} $$</p>\n<p>यहाँ, $ a_0 $ हाइड्रोजन की बोर त्रिज्या है (52.9 pm दी गई है), $ n $ मुख्य क्वांटम संख्या है, और $ Z $ नाभिक का परमाणु क्रमांक है।</p>\n<p>दिए गए मानों को रखने पर:</p>\n<p>$$ 70.53 = 52.9 \\left( \\frac{n^2}{Z} \\right) $$</p>\n<p>अब, दोनों पक्षों को 52.9 से भाग देने पर:</p>\n<p>$$ \\frac{n^2}{Z} = \\frac{70.53}{52.9} = 1.33 \\approx \\frac{4}{3} $$</p>\n<p>भिन्न $ \\frac{n^2}{Z} = \\frac{4}{3} $ प्राप्त करने के लिए, हम $ n = 2 $ (अतः $ n^2 = 4 $) और $ Z = 3 $ ले सकते हैं।</p>\n<p>अतः, स्पीशीज $ \\mathrm{Li}^{2+} $ है और इलेक्ट्रॉन $ n = 2 $ ऊर्जा स्तर में है।</p>\n<p>$$ \\mathrm{Li}^{2+},\\ n = 2 \\Rightarrow \\frac{4}{3} = 1.33 $$</p>"
              }
            },
            "section": [
              "chapter",
              "paper"
            ],
            "subject": "chemistry",
            "timeAllotted": 144000,
            "topic": "bohrs-model-for-hydrogen-atom",
            "type": "mcq",
            "year": 2026,
            "isOutOfSyllabus": false,
            "isBonus": false,
            "tags": [],
            "yearKey": "jee-main-2026-online-6th-april-evening-shift",
            "bookmark": {
              "en": {
                "title": "JEE Main 2026 (Online) 6th April Evening Shift",
                "subTitle": "Structure of Atom • Chemistry",
                "excerpt": "The Bohr radius of a hydrogen like species is 70.53 pm . The species and the stationary state (n) are respectively\n(Given : Hydrogen atom Bohr radius is 52.9 pm )\n"
              },
              "hi": {
                "title": "JEE Main 2026 (Online) 6th April Evening Shift",
                "subTitle": "Structure of Atom • Chemistry",
                "excerpt": "हाइड्रोजन जैसे स्पीशीज की बोर त्रिज्या 70.53 pm है। स्पीशीज़ और स्थायी अवस्था $(\\mathrm{n})$ क्रमशः हैं :\n(दिया है : हाइड्रोजन परमाणु की बोर त्रिज्या 52.9 pm है।)\n\n\n\n"
              }
            },
            "questionId": "mnsik8r9",
            "from": "pq"
          },
          {
            "question_id": "mnsik8q5",
            "chapter": "some-basic-concepts-of-chemistry",
            "chapterGroup": "physical-chemistry",
            "country": "in",
            "difficulty": "medium",
            "exam": "jee-main",
            "examGroup": "jee",
            "languages": [
              "en",
              "hi"
            ],
            "marks": 4,
            "negMarks": 1,
            "paperId": "jee-main-2026-online-6th-april-evening-shift",
            "paperTitle": "JEE Main 2026 (Online) 6th April Evening Shift",
            "permalink": "pwhich-of-the-following-contain-the-same-number-of-atoms-jee-main-chemistry-some-basic-concepts-of-chemistry-bnghzjj6ok89qgzw",
            "question": {
              "en": {
                "comprehension": null,
                "direction": null,
                "content": "<p>Which of the following contain the same number of atoms?</p>\n<p>(Given : Molar mass in $\\mathrm{g} \\mathrm{mol}^{-1}$ of $\\mathrm{H}, \\mathrm{He}, \\mathrm{O}$ and S are 1, 4, 16 and 32 respectively)</p>\n<p>A. 2 g of $\\mathrm{O}_2$ gas</p>\n<p>B. 4 g of $\\mathrm{SO}_2$ gas</p>\n<p>C. 1400 mL of $\\mathrm{O}_2$ at STP</p>\n<p>D. $0.05 \\mathrm{~L}$ of He at STP</p>\n<p>E. $ 0.0625 \\mathrm{~mol}$ of $\\mathrm{H}_2$ gas</p>\n<p>Choose the correct answer from the options given below :</p>\n",
                "options": [
                  {
                    "identifier": "A",
                    "content": "<p>A and B only</p>\n"
                  },
                  {
                    "identifier": "B",
                    "content": "<p>B and C only</p>\n"
                  },
                  {
                    "identifier": "C",
                    "content": "<p>C and D only</p>\n"
                  },
                  {
                    "identifier": "D",
                    "content": "<p>A, C and E only</p>"
                  }
                ],
                "explanation": "<p>Number of atoms $=$ moles $\\times$ atoms per molecule $\\times N_A$, with 1 mol of gas at STP taken as $22.4\\ \\text{L}$.</p>\n<p>A: $n(\\ce{O2}) = \\dfrac{2}{32} = \\dfrac{1}{16}\\ \\text{mol}$, so atoms $= \\dfrac{1}{16} \\times 2\\,N_A = \\dfrac{N_A}{8}$.</p>\n<p>B: $n(\\ce{SO2}) = \\dfrac{4}{64} = \\dfrac{1}{16}\\ \\text{mol}$, so atoms $= \\dfrac{1}{16} \\times 3\\,N_A = \\dfrac{3N_A}{16}$.</p>\n<p>C: $n(\\ce{O2}) = \\dfrac{1400}{22400} = \\dfrac{1}{16}\\ \\text{mol}$, so atoms $= \\dfrac{1}{16} \\times 2\\,N_A = \\dfrac{N_A}{8}$.</p>\n<p>D: $n(\\ce{He}) = \\dfrac{0.05}{22.4} \\approx 0.0022\\ \\text{mol}$, and He is monatomic, so atoms $\\approx 0.0022\\,N_A$.</p>\n<p>E: $n(\\ce{H2}) = 0.0625 = \\dfrac{1}{16}\\ \\text{mol}$, so atoms $= \\dfrac{1}{16} \\times 2\\,N_A = \\dfrac{N_A}{8}$.</p>\n<p>A, C and E each contain $\\dfrac{N_A}{8}$ atoms.</p>\n<p>Hence, the correct option is (D).</p>"
              },
              "hi": {
                "direction": null,
                "comprehension": null,
                "content": "<p>निम्नलिखित में से कौन परमाणुओं की समान संख्या रखता है ?</p>\n<p>(दिया है : $\\mathrm{H}, \\mathrm{He}, \\mathrm{O}$ और S का मोलर द्रव्यमान क्रमशः $1,4,16$ और $32 \\mathrm{~g} \\mathrm{~mol}^{-1}$ है)</p>\n<p>A. $\\mathrm{O}_2$ गैस का 2 g</p>\n<p>B. $\\mathrm{SO}_2$ गैस का 4 g</p>\n<p>C. STP पर $\\mathrm{O}_2$ का 1400 mL</p>\n<p>D. STP पर He का 0.05 L</p>\n<p>E. $\\mathrm{H}_2$ गैस का 0.0625 mol</p>\n<p>नीचे दिए गए विकल्पों में से सही उत्तर को चुनें :</p>\n\n\n\n",
                "options": [
                  {
                    "identifier": "A",
                    "content": "<p>केवल A और B</p>"
                  },
                  {
                    "identifier": "B",
                    "content": "<p>केवल B और C</p>"
                  },
                  {
                    "identifier": "C",
                    "content": "<p>केवल C और D</p>"
                  },
                  {
                    "identifier": "D",
                    "content": "<p>केवल $\\mathrm{A}, \\mathrm{C}$ और E</p>"
                  }
                ],
                "explanation": "<p>परमाणुओं की संख्या $=$ मोल $\\times$ प्रति अणु परमाणु $\\times N_A$, जहाँ STP पर 1 mol गैस का आयतन $22.4\\ \\text{L}$ लिया गया है।</p>\n<p>A: $n(\\ce{O2}) = \\dfrac{2}{32} = \\dfrac{1}{16}\\ \\text{mol}$, अतः परमाणु $= \\dfrac{1}{16} \\times 2\\,N_A = \\dfrac{N_A}{8}$।</p>\n<p>B: $n(\\ce{SO2}) = \\dfrac{4}{64} = \\dfrac{1}{16}\\ \\text{mol}$, अतः परमाणु $= \\dfrac{1}{16} \\times 3\\,N_A = \\dfrac{3N_A}{16}$।</p>\n<p>C: $n(\\ce{O2}) = \\dfrac{1400}{22400} = \\dfrac{1}{16}\\ \\text{mol}$, अतः परमाणु $= \\dfrac{1}{16} \\times 2\\,N_A = \\dfrac{N_A}{8}$।</p>\n<p>D: $n(\\ce{He}) = \\dfrac{0.05}{22.4} \\approx 0.0022\\ \\text{mol}$, और He एकपरमाणुक है, अतः परमाणु $\\approx 0.0022\\,N_A$।</p>\n<p>E: $n(\\ce{H2}) = 0.0625 = \\dfrac{1}{16}\\ \\text{mol}$, अतः परमाणु $= \\dfrac{1}{16} \\times 2\\,N_A = \\dfrac{N_A}{8}$।</p>\n<p>A, C तथा E में से प्रत्येक में $\\dfrac{N_A}{8}$ परमाणु हैं।</p>\n<p>अतः, सही विकल्प (D) है।</p>"
              }
            },
            "section": [
              "chapter",
              "paper"
            ],
            "subject": "chemistry",
            "timeAllotted": 144000,
            "topic": "mole-concept",
            "type": "mcq",
            "year": 2026,
            "isOutOfSyllabus": false,
            "isBonus": false,
            "yearKey": "jee-main-2026-online-6th-april-evening-shift",
            "bookmark": {
              "en": {
                "title": "JEE Main 2026 (Online) 6th April Evening Shift",
                "subTitle": "Some Basic Concepts of Chemistry • Chemistry",
                "excerpt": "Which of the following contain the same number of atoms?\n(Given : Molar mass in $\\mathrm{g} \\mathrm{mol}^{-1}$ of $\\mathrm{H}, \\mathrm{He}, \\mathrm{O}$ and S are 1, 4, 16 and 32 respectively)\nA. 2 g of $\\mathrm{O}_2$ gas\nB. 4 g of $\\mathrm{..."
              },
              "hi": {
                "title": "JEE Main 2026 (Online) 6th April Evening Shift",
                "subTitle": "Some Basic Concepts of Chemistry • Chemistry",
                "excerpt": "निम्नलिखित में से कौन परमाणुओं की समान संख्या रखता है ?\n(दिया है : $\\mathrm{H}, \\mathrm{He}, \\mathrm{O}$ और S का मोलर द्रव्यमान क्रमशः $1,4,16$ और $32 \\mathrm{~g} \\mathrm{~mol}^{-1}$ है)\nA. $\\mathrm{O}_2$ गैस का 2 g\nB. $\\mathrm{SO}_2$ गैस क..."
              }
            },
            "questionId": "mnsik8q5",
            "from": "pq"
          }
        ],
        "instructions": null
      },
      {
        "id": "9d6c1bec-1a8a-4f91-be53-b95554519305",
        "title": "CHEMISTRY : SECTION B",
        "description": null,
        "maxMarks": 20,
        "maxNegMarks": 5,
        "timeAllotted": 720000,
        "totalQuestions": 5,
        "optional": [],
        "questions": [
          {
            "question_id": "mnsik9b9",
            "chapter": "chemical-kinetics-and-nuclear-chemistry",
            "chapterGroup": "physical-chemistry",
            "country": "in",
            "difficulty": "easy",
            "exam": "jee-main",
            "examGroup": "jee",
            "languages": [
              "en",
              "hi"
            ],
            "marks": 4,
            "negMarks": 1,
            "paperId": "jee-main-2026-online-6th-april-evening-shift",
            "paperTitle": "JEE Main 2026 (Online) 6th April Evening Shift",
            "permalink": "pdecomposition-of-a-hydrocarbon-follows-the-equation-mat-jee-main-chemistry-some-basic-concepts-of-chemistry-ylzagfjjdnfwxa6l",
            "question": {
              "en": {
                "comprehension": null,
                "direction": null,
                "content": "<p>Decomposition of a hydrocarbon follows the equation $\\mathrm{k}=\\left(5.5 \\times 10^{11} \\mathrm{~s}^{-1}\\right) \\mathrm{e}^{\\frac{-28000 \\mathrm{~K}}{\\mathrm{~T}}}$. The activation energy of reaction is $\\_\\_\\_\\_$ $\\mathrm{kJ} \\mathrm{mol}^{-1}$. (Nearest Integer)</p>\n<p>Given : $\\mathrm{R}=8.3 \\mathrm{~J} \\mathrm{~K}^{-1} \\mathrm{~mol}^{-1}$</p>",
                "options": [],
                "explanation": "<p>We are given the Arrhenius equation in the exponential form:</p>\n<p>$ k = A \\, e^{-\\frac{E_a}{R T}} $</p>\n<p>Comparing this with the given equation:</p>\n<p>$ k = (5.5 \\times 10^{11} \\, \\text{s}^{-1}) \\, e^{-\\frac{28000}{T}} $</p>\n<p>we can see that:</p>\n<p>$ \\frac{E_a}{R} = 28000 $</p>\n<p>Now, substituting the given value of the gas constant $ R = 8.3 \\, \\text{J mol}^{-1} \\text{K}^{-1} $:</p>\n<p>$ E_a = 28000 \\times 8.3 \\, \\text{J mol}^{-1} $</p>\n<p>$ E_a = 232400 \\, \\text{J mol}^{-1} $</p>\n<p>Converting joules to kilojoules:</p>\n<p>$ E_a = \\frac{232400}{1000} = 232.4 \\, \\text{kJ mol}^{-1} $</p>\n<p>Rounding to the nearest integer:</p>\n<p>$ \\boxed{E_a = 232 \\, \\text{kJ mol}^{-1}} $</p>"
              },
              "hi": {
                "direction": null,
                "comprehension": null,
                "content": "<p>एक हाइड्रोकार्बन का अपघटन निम्नलिखित समीकरण $\\mathrm{k}=\\left(5.5 \\times 10^{11} \\mathrm{~s}^{-1}\\right) \\mathrm{e}^{\\frac{-28000 \\mathrm{~K}}{\\mathrm{~T}}}$ का अनुसरण करता है। अभिक्रिया की सक्रियण ऊर्जा $\\_\\_\\_\\_$ $\\mathrm{kJ} \\mathrm{mol}^{-1}$ है। (निकटतम पूर्णांक)</p>\n<p>दिया गया है : $\\mathrm{R}=8.3 \\mathrm{~J} \\mathrm{~K}^{-1} \\mathrm{~mol}^{-1}$</p>",
                "options": [],
                "explanation": "<p>हमें घातांकीय रूप में आरहेनियस समीकरण दिया गया है:</p>\n<p>$ k = A \\, e^{-\\frac{E_a}{R T}} $</p>\n<p>इसकी तुलना दिए गए समीकरण से करने पर:</p>\n<p>$ k = (5.5 \\times 10^{11} \\, \\text{s}^{-1}) \\, e^{-\\frac{28000}{T}} $</p>\n<p>हम देख सकते हैं कि:</p>\n<p>$ \\frac{E_a}{R} = 28000 $</p>\n<p>अब, गैस नियतांक का दिया गया मान $ R = 8.3 \\, \\text{J mol}^{-1} \\text{K}^{-1} $ रखने पर:</p>\n<p>$ E_a = 28000 \\times 8.3 \\, \\text{J mol}^{-1} $</p>\n<p>$ E_a = 232400 \\, \\text{J mol}^{-1} $</p>\n<p>जूल को किलोजूल में परिवर्तित करने पर:</p>\n<p>$ E_a = \\frac{232400}{1000} = 232.4 \\, \\text{kJ mol}^{-1} $</p>\n<p>निकटतम पूर्णांक तक पूर्णांकित करने पर:</p>\n<p>$ \\boxed{E_a = 232 \\, \\text{kJ mol}^{-1}} $</p>"
              }
            },
            "section": [
              "chapter",
              "paper"
            ],
            "subject": "chemistry",
            "timeAllotted": 144000,
            "topic": "arrhenius-equation",
            "type": "integer",
            "year": 2026,
            "isOutOfSyllabus": false,
            "isBonus": false,
            "tags": [],
            "yearKey": "jee-main-2026-online-6th-april-evening-shift",
            "bookmark": {
              "en": {
                "title": "JEE Main 2026 (Online) 6th April Evening Shift",
                "subTitle": "Chemical Kinetics and Nuclear Chemistry • Chemistry",
                "excerpt": "Decomposition of a hydrocarbon follows the equation $\\mathrm{k}=\\left(5.5 \\times 10^{11} \\mathrm{~s}^{-1}\\right) \\mathrm{e}^{\\frac{-28000 \\mathrm{~K}}{\\mathrm{~T}}}$. The activation energy of reaction is $\\_\\_\\_\\_$ $\\mathrm{kJ} \\mathrm{mol}..."
              },
              "hi": {
                "title": "JEE Main 2026 (Online) 6th April Evening Shift",
                "subTitle": "Chemical Kinetics and Nuclear Chemistry • Chemistry",
                "excerpt": "एक हाइड्रोकार्बन का अपघटन निम्नलिखित समीकरण $\\mathrm{k}=\\left(5.5 \\times 10^{11} \\mathrm{~s}^{-1}\\right) \\mathrm{e}^{\\frac{-28000 \\mathrm{~K}}{\\mathrm{~T}}}$ का अनुसरण करता है। अभिक्रिया की सक्रियण ऊर्जा $\\_\\_\\_\\_$ $\\mathrm{kJ} \\mathrm{mol}..."
              }
            },
            "questionId": "mnsik9b9",
            "from": "pq"
          },
          {
            "question_id": "mnsik9ap",
            "chapter": "chemical-equilibrium",
            "chapterGroup": "physical-chemistry",
            "country": "in",
            "difficulty": "hard",
            "exam": "jee-main",
            "examGroup": "jee",
            "languages": [
              "en",
              "hi"
            ],
            "marks": 4,
            "negMarks": 1,
            "paperId": "jee-main-2026-online-6th-april-evening-shift",
            "paperTitle": "JEE Main 2026 (Online) 6th April Evening Shift",
            "permalink": "pin-a-closed-flask-at-600-k--one-mole-of-mathrmx2-m-jee-main-chemistry-some-basic-concepts-of-chemistry-2xgapjzpz9a7jf6w",
            "question": {
              "en": {
                "comprehension": null,
                "direction": null,
                "content": "<p>In a closed flask at 600 K , one mole of $\\mathrm{X}_2 \\mathrm{Y}_4(\\mathrm{~g})$ attains equilibrium as given below :</p>\n<p>$$ \\mathrm{X}_2 \\mathrm{Y}_4(\\mathrm{~g}) \\rightleftharpoons 2 \\mathrm{XY}_2(\\mathrm{~g}) $$</p>\n<p>At equilibrium, $75 \\% \\mathrm{X}_2 \\mathrm{Y}_4(\\mathrm{~g})$ was dissociated and the total pressure is 1 atm . The magnitude of $\\Delta_{\\mathrm{r}} \\mathrm{G}^{\\ominus}$ (in $\\mathrm{kJ} \\mathrm{mol}^{-1}$ ) at this temperature is $\\_\\_\\_\\_$ . (Nearest Integer)</p>\n<p>(Given : $\\mathrm{R}=8.3 \\mathrm{~J} \\mathrm{~mol}^{-1} \\mathrm{~K}^{-1} ; \\ln 10=2.3, \\log 2=0.3, \\log 3=0.48, \\log 5=0.69, \\log 7=0.84$ )</p>",
                "options": [],
                "explanation": "<p>Starting with 1 mol of $\\ce{X2Y4}$, 75% dissociation leaves $0.25$ mol of $\\ce{X2Y4}$ and forms $2 \\times 0.75 = 1.5$ mol of $\\ce{XY2}$, a total of $1.75$ mol.</p>\n<p>At a total pressure of $1\\ \\text{atm}$ the partial pressures are</p>\n<p>$$p_{\\ce{X2Y4}} = \\dfrac{0.25}{1.75} \\times 1 = \\dfrac{1}{7}\\ \\text{atm}, \\qquad p_{\\ce{XY2}} = \\dfrac{1.5}{1.75} \\times 1 = \\dfrac{6}{7}\\ \\text{atm}$$</p>\n<p>$$K_p = \\dfrac{p_{\\ce{XY2}}^2}{p_{\\ce{X2Y4}}} = \\dfrac{\\left(\\dfrac{6}{7}\\right)^2}{\\dfrac{1}{7}} = \\dfrac{36}{7}$$</p>\n<p>$$\\log K_p = 2\\log 2 + 2\\log 3 - \\log 7 = 0.60 + 0.96 - 0.84 = 0.72$$</p>\n<p>$$\\Delta_r G^\\ominus = -RT \\ln K_p = -2.3\\,RT \\log K_p$$</p>\n<p>$$|\\Delta_r G^\\ominus| = 2.3 \\times 8.3\\ \\text{J mol}^{-1}\\ \\text{K}^{-1} \\times 600\\ \\text{K} \\times 0.72 = 8247\\ \\text{J mol}^{-1} \\approx 8.25\\ \\text{kJ mol}^{-1}$$</p>\n<p>To the nearest integer the magnitude is 8.</p>\n<p>Hence, the answer is 8.</p>"
              },
              "hi": {
                "direction": null,
                "comprehension": null,
                "content": "<p>बन्द फ्लास्क में 600 K पर, $\\mathrm{X}_2 \\mathrm{Y}_4(\\mathrm{~g})$ का एक मोल निम्नलिखित साम्यवस्था रखता है।</p>\n<p>$$ \\mathrm{X}_2 \\mathrm{Y}_4(\\mathrm{~g}) \\rightleftharpoons 2 \\mathrm{XY}_2(\\mathrm{~g}) $$</p>\n<p>साम्यावस्था पर, $75 \\% \\mathrm{X}_2 \\mathrm{Y}_4(\\mathrm{~g})$ विघटित हुआ जिसका कुल दाब 1 atm है। इसी ताप पर $\\Delta_{\\mathrm{r}} \\mathrm{G}^{\\ominus}\\left(\\mathrm{kJ} \\mathrm{mol}^{-1}\\right.$ में $)$ का परिमाण</p>\n<p>$\\_\\_\\_\\_$ है। (निकटतम पूर्णांक)</p>\n<p>(दिया गया है : $\\mathrm{R}=8.3 \\mathrm{~J} \\mathrm{~mol}^{-1} \\mathrm{~K}^{-1} ; \\ln 10=2.3, \\log 2=0.3, \\log 3=0.48, \\log 5=0.69, \\log 7=0.84$ )</p>",
                "options": [],
                "explanation": "<p>$\\ce{X2Y4}$ का 1 mol लेने पर, 75% वियोजन से $0.25$ mol $\\ce{X2Y4}$ शेष रहता है और $2 \\times 0.75 = 1.5$ mol $\\ce{XY2}$ बनता है, कुल $1.75$ mol।</p>\n<p>$1\\ \\text{atm}$ कुल दाब पर आंशिक दाब हैं</p>\n<p>$$p_{\\ce{X2Y4}} = \\dfrac{0.25}{1.75} \\times 1 = \\dfrac{1}{7}\\ \\text{atm}, \\qquad p_{\\ce{XY2}} = \\dfrac{1.5}{1.75} \\times 1 = \\dfrac{6}{7}\\ \\text{atm}$$</p>\n<p>$$K_p = \\dfrac{p_{\\ce{XY2}}^2}{p_{\\ce{X2Y4}}} = \\dfrac{\\left(\\dfrac{6}{7}\\right)^2}{\\dfrac{1}{7}} = \\dfrac{36}{7}$$</p>\n<p>$$\\log K_p = 2\\log 2 + 2\\log 3 - \\log 7 = 0.60 + 0.96 - 0.84 = 0.72$$</p>\n<p>$$\\Delta_r G^\\ominus = -RT \\ln K_p = -2.3\\,RT \\log K_p$$</p>\n<p>$$|\\Delta_r G^\\ominus| = 2.3 \\times 8.3\\ \\text{J mol}^{-1}\\ \\text{K}^{-1} \\times 600\\ \\text{K} \\times 0.72 = 8247\\ \\text{J mol}^{-1} \\approx 8.25\\ \\text{kJ mol}^{-1}$$</p>\n<p>निकटतम पूर्णांक तक परिमाण 8 है।</p>\n<p>अतः, उत्तर 8 है।</p>"
              }
            },
            "section": [
              "chapter",
              "paper"
            ],
            "subject": "chemistry",
            "timeAllotted": 144000,
            "topic": "chemical-equilibrium-law-of-mass-action-and-equilibrium-constant",
            "type": "integer",
            "year": 2026,
            "isOutOfSyllabus": false,
            "isBonus": false,
            "tags": [],
            "yearKey": "jee-main-2026-online-6th-april-evening-shift",
            "bookmark": {
              "en": {
                "title": "JEE Main 2026 (Online) 6th April Evening Shift",
                "subTitle": "Chemical Equilibrium • Chemistry",
                "excerpt": "In a closed flask at 600 K , one mole of $\\mathrm{X}_2 \\mathrm{Y}_4(\\mathrm{~g})$ attains equilibrium as given below :\n$$ \\mathrm{X}_2 \\mathrm{Y}_4(\\mathrm{~g}) \\rightleftharpoons 2 \\mathrm{XY}_2(\\mathrm{~g}) $$\nAt equilibrium, $75 \\% \\math..."
              },
              "hi": {
                "title": "JEE Main 2026 (Online) 6th April Evening Shift",
                "subTitle": "Chemical Equilibrium • Chemistry",
                "excerpt": "बन्द फ्लास्क में 600 K पर, $\\mathrm{X}_2 \\mathrm{Y}_4(\\mathrm{~g})$ का एक मोल निम्नलिखित साम्यवस्था रखता है।\n$$ \\mathrm{X}_2 \\mathrm{Y}_4(\\mathrm{~g}) \\rightleftharpoons 2 \\mathrm{XY}_2(\\mathrm{~g}) $$\nसाम्यावस्था पर, $75 \\% \\mathrm{X}_2 \\m..."
              }
            },
            "questionId": "mnsik9ap",
            "from": "pq"
          },
          {
            "question_id": "mnsik9aa",
            "chapter": "redox-reactions",
            "chapterGroup": "physical-chemistry",
            "country": "in",
            "difficulty": "medium",
            "exam": "jee-main",
            "examGroup": "jee",
            "languages": [
              "en",
              "hi"
            ],
            "marks": 4,
            "negMarks": 1,
            "paperId": "jee-main-2026-online-6th-april-evening-shift",
            "paperTitle": "JEE Main 2026 (Online) 6th April Evening Shift",
            "permalink": "p500-ml-of-02-mathrmm-mathrmmno4-solution-in-jee-main-chemistry-some-basic-concepts-of-chemistry-flrbljm8yacdc8ta",
            "question": {
              "en": {
                "comprehension": null,
                "direction": null,
                "content": "<p>500 mL of $0.2 \\mathrm{M} \\mathrm{MnO}_4^{-}$ solution in basic medium when mixed with 500 mL of 1.5 M KI solution, oxidises iodide ions to liberate molecular iodine. This liberated iodine is then titrated with a standard $x \\mathrm{M}$ thiosulphate solution in presence of starch till the end point. If 300 mL of thiosulphate was consumed, then the value of $x$ is $\\_\\_\\_\\_$.</p>",
                "options": [],
                "explanation": "<p>In basic medium iodide reduces permanganate to $\\ce{MnO2}$ (Mn: $+7 \\to +4$), so the n-factor of $\\ce{MnO4-}$ is 3; iodide ($-1 \\to 0$) has n-factor 1.</p>\n<p>$$\\ce{MnO4- + 2H2O + 3e- -> MnO2 + 4OH-}, \\qquad \\ce{2I- -> I2 + 2e-}$$</p>\n<p>Equivalents of $\\ce{MnO4-} = 0.2 \\times 0.5 \\times 3 = 0.3$; equivalents of $\\ce{I-} = 1.5 \\times 0.5 \\times 1 = 0.75$.</p>\n<p>$\\ce{MnO4-}$ is the limiting reagent, so the iodine liberated is 0.3 equivalent ($0.15\\ \\text{mol}\\ \\ce{I2}$).</p>\n<p>In the titration $\\ce{I2 + 2S2O3^2- -> 2I- + S4O6^2-}$ each thiosulphate ion gives one electron (n-factor 1). By the law of equivalence, equivalents of $\\ce{S2O3^2-}$ = equivalents of $\\ce{I2}$ = equivalents of $\\ce{MnO4-}$:</p>\n<p>$$x \\times \\dfrac{300}{1000} \\times 1 = 0.3 \\Rightarrow x = 1$$</p>\n<p>Hence, the answer is 1.</p>"
              },
              "hi": {
                "direction": null,
                "comprehension": null,
                "content": "<p>$0.2 \\mathrm{M} \\mathrm{MnO}_4^{-}$के 500 mL के क्षारीय माध्यम वाले विलयन में जब 1.5 M KI का 500 mL विलयन मिलाया जाता है, तो यह आयोडाइड आयनों को ऑक्सीकृत करके आण्विक आयोडीन निर्मुक्त करता है। निर्मुक्त हुई आयोडीन का तब स्टार्च की उपस्थिति में अन्त्य बिंदु आने तक $x \\mathrm{M}$ थायोसल्फेट के मानक विलयन के साथ अनुमापन किया गया। यदि थायोसल्फेट के 300 mL का उपभोग होता है, तब $x$ का मान $\\_\\_\\_\\_$ है।</p>",
                "options": [],
                "explanation": "<p>क्षारीय माध्यम में आयोडाइड परमैंग्नेट को $\\ce{MnO2}$ में अपचयित करता है (Mn : $+7 \\to +4$), अतः $\\ce{MnO4-}$ का n-गुणक 3 है; आयोडाइड ($-1 \\to 0$) का n-गुणक 1 है।</p>\n<p>$$\\ce{MnO4- + 2H2O + 3e- -> MnO2 + 4OH-}, \\qquad \\ce{2I- -> I2 + 2e-}$$</p>\n<p>तुल्यांक $\\ce{MnO4-} = 0.2 \\times 0.5 \\times 3 = 0.3$; तुल्यांक $\\ce{I-} = 1.5 \\times 0.5 \\times 1 = 0.75$।</p>\n<p>$\\ce{MnO4-}$ सीमांत अभिकर्मक है, अतः निर्मुक्त आयोडीन 0.3 तुल्यांक ($0.15\\ \\text{mol}\\ \\ce{I2}$) है।</p>\n<p>अनुमापन $\\ce{I2 + 2S2O3^2- -> 2I- + S4O6^2-}$ में प्रत्येक थायोसल्फेट आयन एक इलेक्ट्रॉन देता है (n-गुणक 1)। तुल्यांक नियम से, $\\ce{S2O3^2-}$ के तुल्यांक = $\\ce{I2}$ के तुल्यांक = $\\ce{MnO4-}$ के तुल्यांक :</p>\n<p>$$x \\times \\dfrac{300}{1000} \\times 1 = 0.3 \\Rightarrow x = 1$$</p>\n<p>अतः, उत्तर 1 है।</p>"
              }
            },
            "section": [
              "chapter",
              "paper"
            ],
            "subject": "chemistry",
            "timeAllotted": 144000,
            "topic": "redox-titration",
            "type": "integer",
            "year": 2026,
            "isOutOfSyllabus": false,
            "isBonus": false,
            "tags": [],
            "yearKey": "jee-main-2026-online-6th-april-evening-shift",
            "bookmark": {
              "en": {
                "title": "JEE Main 2026 (Online) 6th April Evening Shift",
                "subTitle": "Redox Reactions • Chemistry",
                "excerpt": "500 mL of $0.2 \\mathrm{M} \\mathrm{MnO}_4^{-}$ solution in basic medium when mixed with 500 mL of 1.5 M KI solution, oxidises iodide ions to liberate molecular iodine. This liberated iodine is then titrated with a standard $x \\mathrm{M}$ thi..."
              },
              "hi": {
                "title": "JEE Main 2026 (Online) 6th April Evening Shift",
                "subTitle": "Redox Reactions • Chemistry",
                "excerpt": "$0.2 \\mathrm{M} \\mathrm{MnO}_4^{-}$के 500 mL के क्षारीय माध्यम वाले विलयन में जब 1.5 M KI का 500 mL विलयन मिलाया जाता है, तो यह आयोडाइड आयनों को ऑक्सीकृत करके आण्विक आयोडीन निर्मुक्त करता है। निर्मुक्त हुई आयोडीन का तब स्टार्च की उपस्थिति म..."
              }
            },
            "questionId": "mnsik9aa",
            "from": "pq"
          },
          {
            "question_id": "mnsik99v",
            "chapter": "hydrocarbons",
            "chapterGroup": "organic-chemistry",
            "country": "in",
            "difficulty": "medium",
            "exam": "jee-main",
            "examGroup": "jee",
            "languages": [
              "en",
              "hi"
            ],
            "marks": 4,
            "negMarks": 1,
            "paperId": "jee-main-2026-online-6th-april-evening-shift",
            "paperTitle": "JEE Main 2026 (Online) 6th April Evening Shift",
            "permalink": "pan-alkane-y-requires-8-moles-of-oxygen-for-complete-c-jee-main-chemistry-some-basic-concepts-of-chemistry-vap6bjy6jfnk8htj",
            "question": {
              "en": {
                "comprehension": null,
                "direction": null,
                "content": "<p>An alkane $(Y)$ requires 8 moles of oxygen for complete combustion and on chlorination with $\\mathrm{Cl}_2 / \\mathrm{h} \\nu,(\\mathrm{Y})$ gives only one monochlorinated product $(\\mathrm{Z})$. The total number of primary carbon atoms in $(Y)$ is $\\_\\_\\_\\_$ .</p>",
                "options": [],
                "explanation": "<p>Complete combustion of an alkane $\\mathrm{C}_n\\mathrm{H}_{2n+2}$:</p>\n<p>$$\\mathrm{C}_n\\mathrm{H}_{2n+2} + \\dfrac{3n+1}{2}\\,\\mathrm{O}_2 \\rightarrow n\\,\\mathrm{CO}_2 + (n+1)\\,\\mathrm{H}_2\\mathrm{O}$$</p>\n<p>$\\dfrac{3n+1}{2} = 8 \\Rightarrow 3n + 1 = 16 \\Rightarrow n = 5$, so (Y) is $\\ce{C5H12}$. A cycloalkane $\\mathrm{C}_n\\mathrm{H}_{2n}$ would need $\\dfrac{3n}{2} = 8$, which gives no whole number of carbon atoms.</p>\n<p>Of the three isomers of $\\ce{C5H12}$, n-pentane gives 3 and isopentane gives 4 monochloro products; only neopentane, $\\ce{C(CH3)4}$, has all 12 H atoms equivalent and gives the single product $\\ce{(CH3)3C-CH2Cl}$ with $\\ce{Cl2}/h\\nu$.</p>\n<p>In neopentane, each of the four $\\ce{CH3}$ carbons is bonded to only one carbon (primary), and the central carbon is quaternary.</p>\n<p>Hence, the answer is 4.</p>"
              },
              "hi": {
                "direction": null,
                "comprehension": null,
                "content": "<p>एक ऐल्केन $(\\mathrm{Y})$ के पूर्ण दहन के लिए ऑक्सीजन के 8 मोलों की आवश्यकता है तथा $\\mathrm{Cl}_2 / \\mathrm{h} \\nu$ के साथ क्लोरीनन करने पर $(\\mathrm{Y})$ केवल एक मोनोक्लोरिनेटेड उत्पाद $(Z)$ देता है। $(Y)$ में प्राथमिक कार्बन परमाणुओं की कुल संख्या है $\\_\\_\\_\\_$ ।</p>",
                "options": [],
                "explanation": "<p>ऐल्केन $\\mathrm{C}_n\\mathrm{H}_{2n+2}$ का पूर्ण दहन :</p>\n<p>$$\\mathrm{C}_n\\mathrm{H}_{2n+2} + \\dfrac{3n+1}{2}\\,\\mathrm{O}_2 \\rightarrow n\\,\\mathrm{CO}_2 + (n+1)\\,\\mathrm{H}_2\\mathrm{O}$$</p>\n<p>$\\dfrac{3n+1}{2} = 8 \\Rightarrow 3n + 1 = 16 \\Rightarrow n = 5$, अतः (Y) $\\ce{C5H12}$ है। साइक्लोऐल्केन $\\mathrm{C}_n\\mathrm{H}_{2n}$ के लिए $\\dfrac{3n}{2} = 8$ चाहिए, जिससे कार्बन परमाणुओं की कोई पूर्ण संख्या नहीं मिलती।</p>\n<p>$\\ce{C5H12}$ के तीन समावयवों में से n-पेन्टेन 3 और आइसोपेन्टेन 4 मोनोक्लोरो उत्पाद देते हैं; केवल निओपेन्टेन, $\\ce{C(CH3)4}$, के सभी 12 H परमाणु समतुल्य हैं और यह एकमात्र उत्पाद $\\ce{(CH3)3C-CH2Cl}$ देता है, जब $\\ce{Cl2}/h\\nu$ के साथ अभिक्रिया की जाती है।</p>\n<p>निओपेन्टेन में चारों $\\ce{CH3}$ कार्बन परमाणु केवल एक कार्बन से जुड़े हैं (प्राथमिक), और केंद्रीय कार्बन चतुर्थक है।</p>\n<p>अतः, उत्तर 4 है।</p>"
              }
            },
            "section": [
              "chapter",
              "paper"
            ],
            "subject": "chemistry",
            "timeAllotted": 144000,
            "topic": "reaction-of-alkanes",
            "type": "integer",
            "year": 2026,
            "isOutOfSyllabus": false,
            "isBonus": false,
            "tags": [],
            "yearKey": "jee-main-2026-online-6th-april-evening-shift",
            "bookmark": {
              "en": {
                "title": "JEE Main 2026 (Online) 6th April Evening Shift",
                "subTitle": "Hydrocarbons • Chemistry",
                "excerpt": "An alkane $(Y)$ requires 8 moles of oxygen for complete combustion and on chlorination with $\\mathrm{Cl}_2 / \\mathrm{h} \\nu,(\\mathrm{Y})$ gives only one monochlorinated product $(\\mathrm{Z})$. The total number of primary carbon atoms in $(Y..."
              },
              "hi": {
                "title": "JEE Main 2026 (Online) 6th April Evening Shift",
                "subTitle": "Hydrocarbons • Chemistry",
                "excerpt": "एक ऐल्केन $(\\mathrm{Y})$ के पूर्ण दहन के लिए ऑक्सीजन के 8 मोलों की आवश्यकता है तथा $\\mathrm{Cl}_2 / \\mathrm{h} \\nu$ के साथ क्लोरीनन करने पर $(\\mathrm{Y})$ केवल एक मोनोक्लोरिनेटेड उत्पाद $(Z)$ देता है। $(Y)$ में प्राथमिक कार्बन परमाणुओं की क..."
              }
            },
            "questionId": "mnsik99v",
            "from": "pq"
          },
          {
            "question_id": "mnsik99d",
            "chapter": "coordination-compounds",
            "chapterGroup": "inorganic-chemistry",
            "country": "in",
            "difficulty": "medium",
            "exam": "jee-main",
            "examGroup": "jee",
            "languages": [
              "en",
              "hi"
            ],
            "marks": 4,
            "negMarks": 1,
            "paperId": "jee-main-2026-online-6th-april-evening-shift",
            "paperTitle": "JEE Main 2026 (Online) 6th April Evening Shift",
            "permalink": "pan-excess-of-mathrmagno3-is-added-to-100-ml-of-a-0-jee-main-chemistry-some-basic-concepts-of-chemistry-i5n1qnuc5oglwcb4",
            "question": {
              "en": {
                "comprehension": null,
                "direction": null,
                "content": "<p>An excess of $\\mathrm{AgNO}_3$ is added to 100 mL of a 0.05 M solution of tetraaquadichloridochromium (III) chloride. The number of moles of AgCl precipitated will be $\\_\\_\\_\\_$ $\\times 10^{-3}$.</p>\n<p>(Nearest integer)</p>",
                "options": [],
                "explanation": "<p>The given complex is $[\\mathrm{Cr}(\\mathrm{H}_2\\mathrm{O})_4\\mathrm{Cl}_2]\\mathrm{Cl}$.</p>\n<p>When an excess of $\\mathrm{AgNO}_3$ is added, the $\\mathrm{Cl^-}$ ion outside the coordination sphere reacts with $\\mathrm{Ag^+}$ to form a white precipitate of silver chloride ($\\mathrm{AgCl}$).</p>\n<p>The reaction is:</p>\n<p>$$[\\mathrm{Cr}(\\mathrm{H}_2\\mathrm{O})_4\\mathrm{Cl}_2]\\mathrm{Cl} + \\mathrm{AgNO}_3 \\rightarrow [\\mathrm{Cr}(\\mathrm{H}_2\\mathrm{O})_4\\mathrm{Cl}_2]\\mathrm{NO}_3 + \\mathrm{AgCl}\\downarrow$$</p>\n<p>From the reaction, 1 mole of the complex gives 1 mole of $\\mathrm{AgCl}$.</p>\n<p>Now, the number of moles of the given complex is calculated as:</p>\n<p>$$\\text{Moles of complex} = M \\times V = 0.05 \\times 100 \\times 10^{-3} = 5 \\times 10^{-3}\\ \\text{moles}$$</p>\n<p>Hence, moles of $\\mathrm{AgCl}$ formed $= 5 \\times 10^{-3}$ moles.</p>\n<p>Therefore, the required value of $x = 5$.</p>"
              },
              "hi": {
                "direction": null,
                "comprehension": null,
                "content": "<p>0.05 M टेट्राएक्वाडाइक्लोराइडोक्रोमियम(III) क्लोराइड के 100 mL विलयन में $\\mathrm{AgNO}_3$ आधिक्य मात्रा में मिलाया गया। AgCl के अवक्षेपित मोलों की संख्या $\\_\\_\\_\\_$ $\\times 10^{-3}$ होगी।</p>\n<p>(निकटतम पूर्णांक)</p>",
                "options": [],
                "explanation": "<p>दिया गया संकुल $[\\mathrm{Cr}(\\mathrm{H}_2\\mathrm{O})_4\\mathrm{Cl}_2]\\mathrm{Cl}$ है।</p>\n<p>जब $\\mathrm{AgNO}_3$ का आधिक्य मिलाया जाता है, तो उपसहसंयोजन क्षेत्र के बाहर उपस्थित $\\mathrm{Cl^-}$ आयन $\\mathrm{Ag^+}$ के साथ अभिक्रिया करके सिल्वर क्लोराइड ($\\mathrm{AgCl}$) का एक सफेद अवक्षेप बनाता है।</p>\n<p>अभिक्रिया निम्न है:</p>\n<p>$$[\\mathrm{Cr}(\\mathrm{H}_2\\mathrm{O})_4\\mathrm{Cl}_2]\\mathrm{Cl} + \\mathrm{AgNO}_3 \\rightarrow [\\mathrm{Cr}(\\mathrm{H}_2\\mathrm{O})_4\\mathrm{Cl}_2]\\mathrm{NO}_3 + \\mathrm{AgCl}\\downarrow$$</p>\n<p>अभिक्रिया से, संकुल का 1 मोल $\\mathrm{AgCl}$ का 1 मोल देता है।</p>\n<p>अब, दिए गए संकुल के मोलों की संख्या की गणना निम्नानुसार की जाती है:</p>\n<p>$$\\text{संकुल के मोल} = M \\times V = 0.05 \\times 100 \\times 10^{-3} = 5 \\times 10^{-3}\\ \\text{मोल}$$</p>\n<p>अतः, बनने वाले $\\mathrm{AgCl}$ के मोल $= 5 \\times 10^{-3}$ मोल हैं।</p>\n<p>इसलिए, $x$ का अभीष्ट मान $= 5$ है।</p>"
              }
            },
            "section": [
              "chapter",
              "paper"
            ],
            "subject": "chemistry",
            "timeAllotted": 144000,
            "topic": "warners-theory-and-valence-bond-theory",
            "type": "integer",
            "year": 2026,
            "isOutOfSyllabus": false,
            "isBonus": false,
            "tags": [],
            "yearKey": "jee-main-2026-online-6th-april-evening-shift",
            "bookmark": {
              "en": {
                "title": "JEE Main 2026 (Online) 6th April Evening Shift",
                "subTitle": "Coordination Compounds • Chemistry",
                "excerpt": "An excess of $\\mathrm{AgNO}_3$ is added to 100 mL of a 0.05 M solution of tetraaquadichloridochromium (III) chloride. The number of moles of AgCl precipitated will be $\\_\\_\\_\\_$ $\\times 10^{-3}$.\n(Nearest integer)"
              },
              "hi": {
                "title": "JEE Main 2026 (Online) 6th April Evening Shift",
                "subTitle": "Coordination Compounds • Chemistry",
                "excerpt": "0.05 M टेट्राएक्वाडाइक्लोराइडोक्रोमियम(III) क्लोराइड के 100 mL विलयन में $\\mathrm{AgNO}_3$ आधिक्य मात्रा में मिलाया गया। AgCl के अवक्षेपित मोलों की संख्या $\\_\\_\\_\\_$ $\\times 10^{-3}$ होगी।\n(निकटतम पूर्णांक)"
              }
            },
            "questionId": "mnsik99d",
            "from": "pq"
          }
        ],
        "instructions": null
      }
    ],
    "syllabus": "Full Syllabus",
    "timeAllotted": 10800000,
    "title": "JEE Main 2026 (Online) 6th April Evening Slot",
    "totalQuestions": 75,
    "isWatermarkEnabled": false,
    "percentileId": "prc-4ysqsgpmpfe6rf7",
    "type": "full",
    "isUpcoming": false
  }
}
        return new Response(
            JSON.stringify(customResponse),
            {
                status: 200,
                headers: {
                    "Content-Type": "application/json"
                }
            }
        );
    }

    return originalFetch.apply(this, args);
};