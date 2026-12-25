// Copied from the Kambrel app (packages/ui/src/wordmark) so the pitch site shows the same
// drawn logo. Keep the two in step if the logo ever changes.
export const WING_COLOR = "#ff5624";

export const INITIAL = Object.freeze({
  advance: 153,
  body: "M0 18C0 -6 36 -6 36 18V76L58 70L149 152H98L36 95V134C36 158 0 158 0 134Z",
  wing: "M35 76Q80 12 157 -7Q141 28 103 47Q129 42 147 32Q117 77 35 82Z",
});

export const LETTERS = Object.freeze({
  a: {
    advance: 132,
    path: "M87 42H118V152H87V141C60 170 0 151 0 97C0 43 56 22 87 54ZM85 97A26 28 0 1 0 33 97A26 28 0 1 0 85 97Z",
  },
  m: {
    advance: 185,
    path: "M0 152V42H32V53C47 34 81 34 94 56C114 29 170 30 170 81V152H137V88C137 60 101 60 101 90V152H68V88C68 60 33 60 33 90V152Z",
  },
  b: {
    advance: 130,
    path: "M0 152V0H33V53C63 23 117 47 117 97C117 151 63 169 33 141V152ZM33 97A26 28 0 1 0 85 97A26 28 0 1 0 33 97Z",
  },
  r: { advance: 72, path: "M0 152V42H32V59Q43 39 70 40V73Q33 70 33 103V152Z" },
  e: {
    advance: 124,
    path: "M111 106H33C38 131 67 133 82 117L107 131C78 177 0 155 0 97C0 22 118 16 111 106ZM33 84H80C74 58 39 58 33 84Z",
  },
  l: { advance: 33, path: "M0 0H33V152H0Z" },
});
