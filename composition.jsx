import { jsxDEV } from "react/jsx-dev-runtime";
import React from "react";
import {
  AbsoluteFill,
  Audio,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
  spring,
  Sequence,
  random,
  Img
} from "remotion";
import { useAudioData } from "@remotion/media-utils";
import {
  TransitionSeries,
  linearTiming
} from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
const TypedText = ({ text, startFrame, speed = 2 }) => {
  const frame = useCurrentFrame();
  const charsToShow = Math.floor(Math.max(0, frame - startFrame) / speed);
  const displayText = text.substring(0, charsToShow);
  const showCursor = Math.floor((frame - startFrame) / 15) % 2 === 0;
  return /* @__PURE__ */ jsxDEV("span", { children: [
    displayText,
    charsToShow < text.length && showCursor && /* @__PURE__ */ jsxDEV("span", { style: { opacity: 1 }, children: "|" }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 30,
      columnNumber: 9
    })
  ] }, void 0, true, {
    fileName: "<stdin>",
    lineNumber: 27,
    columnNumber: 5
  });
};
const BackgroundShader = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const turbulence = interpolate(frame, [0, 3600], [2e-3, 8e-3], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  });
  const lightAzimuth = 200 + Math.sin(frame / 120) * 40;
  const lightElevation = 40 + Math.cos(frame / 150) * 20;
  const r1 = 0.4 + Math.sin(frame / 80) * 0.15;
  const g2 = 0.6 + Math.cos(frame / 110) * 0.15;
  const b3 = 0.8 + Math.sin(frame / 140) * 0.15;
  return /* @__PURE__ */ jsxDEV(AbsoluteFill, { style: { transform: `scale(1.5)`, opacity: 0.8 }, children: /* @__PURE__ */ jsxDEV(
    "svg",
    {
      width,
      height,
      viewBox: `0 0 ${width} ${height}`,
      style: { position: "absolute", top: 0, left: 0, width: "100%", height: "100%" },
      children: [
        /* @__PURE__ */ jsxDEV("defs", { children: /* @__PURE__ */ jsxDEV("filter", { id: "shader-water-detailed", children: [
          /* @__PURE__ */ jsxDEV(
            "feTurbulence",
            {
              type: "fractalNoise",
              baseFrequency: `${turbulence}`,
              numOctaves: "4",
              seed: 1,
              result: "turbulence"
            },
            void 0,
            false,
            {
              fileName: "<stdin>",
              lineNumber: 64,
              columnNumber: 13
            }
          ),
          /* @__PURE__ */ jsxDEV(
            "feTurbulence",
            {
              type: "fractalNoise",
              baseFrequency: `${turbulence * 4}`,
              numOctaves: "2",
              seed: 10,
              result: "fine_turbulence"
            },
            void 0,
            false,
            {
              fileName: "<stdin>",
              lineNumber: 72,
              columnNumber: 13
            }
          ),
          /* @__PURE__ */ jsxDEV("feDisplacementMap", { in: "SourceGraphic", in2: "turbulence", scale: 30 + Math.sin(frame / 80) * 10, xChannelSelector: "R", yChannelSelector: "G", result: "displaced" }, void 0, false, {
            fileName: "<stdin>",
            lineNumber: 81,
            columnNumber: 13
          }),
          /* @__PURE__ */ jsxDEV(
            "feSpecularLighting",
            {
              in: "fine_turbulence",
              surfaceScale: "15",
              specularConstant: "1.2",
              specularExponent: "25",
              lightingColor: "#aaccff",
              result: "specular",
              children: /* @__PURE__ */ jsxDEV("feDistantLight", { azimuth: lightAzimuth, elevation: lightElevation }, void 0, false, {
                fileName: "<stdin>",
                lineNumber: 92,
                columnNumber: 15
              })
            },
            void 0,
            false,
            {
              fileName: "<stdin>",
              lineNumber: 84,
              columnNumber: 13
            }
          ),
          /* @__PURE__ */ jsxDEV("feComposite", { in: "specular", in2: "displaced", operator: "in", result: "lit" }, void 0, false, {
            fileName: "<stdin>",
            lineNumber: 96,
            columnNumber: 13
          }),
          /* @__PURE__ */ jsxDEV("feBlend", { in: "displaced", in2: "lit", mode: "screen", result: "blended_water" }, void 0, false, {
            fileName: "<stdin>",
            lineNumber: 99,
            columnNumber: 13
          }),
          /* @__PURE__ */ jsxDEV(
            "feColorMatrix",
            {
              in: "blended_water",
              type: "matrix",
              values: `
                ${r1} 0 0 0 0
                0 ${g2} 0 0 0
                0 0 ${b3} 0 0
                0 0 0 1 0`
            },
            void 0,
            false,
            {
              fileName: "<stdin>",
              lineNumber: 102,
              columnNumber: 13
            }
          )
        ] }, void 0, true, {
          fileName: "<stdin>",
          lineNumber: 62,
          columnNumber: 11
        }) }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 61,
          columnNumber: 9
        }),
        /* @__PURE__ */ jsxDEV("rect", { width: "100%", height: "100%", filter: "url(#shader-water-detailed)", fill: "rgb(10,20,40)" }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 113,
          columnNumber: 9
        })
      ]
    },
    void 0,
    true,
    {
      fileName: "<stdin>",
      lineNumber: 55,
      columnNumber: 7
    }
  ) }, void 0, false, {
    fileName: "<stdin>",
    lineNumber: 54,
    columnNumber: 5
  });
};
const AudioVisualizer = ({ audioSrc }) => {
  const { width, height } = useVideoConfig();
  const audioData = useAudioData(audioSrc);
  const frame = useCurrentFrame();
  if (!audioData || !audioData.frequencyData) {
    return null;
  }
  const numBars = 128;
  const radius = 120;
  const allCaps = audioData.frequencyData;
  const bars = [];
  for (let i = 0; i < numBars; i++) {
    const angle = i / numBars * 2 * Math.PI;
    const start = Math.floor(i * allCaps.length / numBars);
    const end = Math.floor((i + 1) * allCaps.length / numBars);
    const slice = allCaps.slice(start, end);
    const average = slice.reduce((a, b) => a + b, 0) / slice.length;
    const barHeight = interpolate(average, [0, 0.25], [5, 80], {
      extrapolateRight: "clamp"
    });
    const x1 = width / 2 + Math.cos(angle) * radius;
    const y1 = height / 2 + Math.sin(angle) * radius;
    const x2 = width / 2 + Math.cos(angle) * (radius + barHeight);
    const y2 = height / 2 + Math.sin(angle) * (radius + barHeight);
    const hue = (i * (360 / numBars) + frame) % 360;
    const lightness = interpolate(average, [0, 0.25], [40, 70]);
    bars.push(
      /* @__PURE__ */ jsxDEV(
        "line",
        {
          x1,
          y1,
          x2,
          y2,
          stroke: `hsl(${hue}, 100%, ${lightness}%)`,
          strokeWidth: 4,
          strokeLinecap: "round"
        },
        i,
        false,
        {
          fileName: "<stdin>",
          lineNumber: 154,
          columnNumber: 7
        }
      )
    );
  }
  return /* @__PURE__ */ jsxDEV(
    AbsoluteFill,
    {
      style: {
        justifyContent: "center",
        alignItems: "center",
        opacity: 0.8
      },
      children: /* @__PURE__ */ jsxDEV("svg", { width, height, style: { transform: `rotate(${frame / 5}deg)` }, children: /* @__PURE__ */ jsxDEV("g", { style: { filter: "drop-shadow(0 0 10px rgba(255,255,255,0.5))" }, children: bars }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 176,
        columnNumber: 11
      }) }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 175,
        columnNumber: 4
      })
    },
    void 0,
    false,
    {
      fileName: "<stdin>",
      lineNumber: 168,
      columnNumber: 3
    }
  );
};
const ImageSlide = ({ word, imageSrc }) => {
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();
  const imageZoom = spring({
    frame,
    fps,
    config: { damping: 200 },
    durationInFrames: 90
  });
  const textOpacity = interpolate(frame, [15, 45], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  });
  const turbulence = interpolate(frame, [0, 90], [1e-3, 4e-3], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  });
  const displacementScale = interpolate(frame, [0, 90], [8, 14], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  });
  return /* @__PURE__ */ jsxDEV(AbsoluteFill, { children: [
    /* @__PURE__ */ jsxDEV("svg", { width: "100%", height: "100%", children: [
      /* @__PURE__ */ jsxDEV("defs", { children: /* @__PURE__ */ jsxDEV("filter", { id: `image-shader-${word}`, children: [
        /* @__PURE__ */ jsxDEV("feTurbulence", { type: "fractalNoise", baseFrequency: turbulence, numOctaves: "2", seed: word.length, result: "turbulence" }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 214,
          columnNumber: 13
        }),
        /* @__PURE__ */ jsxDEV("feDisplacementMap", { in: "SourceGraphic", in2: "turbulence", scale: displacementScale, xChannelSelector: "R", yChannelSelector: "G" }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 215,
          columnNumber: 13
        })
      ] }, void 0, true, {
        fileName: "<stdin>",
        lineNumber: 213,
        columnNumber: 11
      }) }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 212,
        columnNumber: 9
      }),
      /* @__PURE__ */ jsxDEV(
        "image",
        {
          href: imageSrc,
          width: "100%",
          height: "100%",
          preserveAspectRatio: "xMidYMid slice",
          style: {
            transform: `scale(${1 + imageZoom * 0.1})`
          },
          filter: `url(#image-shader-${word})`
        },
        void 0,
        false,
        {
          fileName: "<stdin>",
          lineNumber: 218,
          columnNumber: 9
        }
      )
    ] }, void 0, true, {
      fileName: "<stdin>",
      lineNumber: 211,
      columnNumber: 7
    }),
    /* @__PURE__ */ jsxDEV(
      AbsoluteFill,
      {
        style: {
          background: "linear-gradient(to top, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0) 50%)"
        }
      },
      void 0,
      false,
      {
        fileName: "<stdin>",
        lineNumber: 229,
        columnNumber: 7
      }
    ),
    /* @__PURE__ */ jsxDEV(
      AbsoluteFill,
      {
        style: {
          justifyContent: "center",
          alignItems: "center",
          opacity: textOpacity
        },
        children: /* @__PURE__ */ jsxDEV(
          "h2",
          {
            style: {
              color: "white",
              fontSize: "4.5rem",
              fontWeight: "bold",
              textTransform: "uppercase",
              textShadow: "0 0 20px black",
              letterSpacing: "0.2em",
              textAlign: "center"
            },
            children: word
          },
          void 0,
          false,
          {
            fileName: "<stdin>",
            lineNumber: 241,
            columnNumber: 9
          }
        )
      },
      void 0,
      false,
      {
        fileName: "<stdin>",
        lineNumber: 234,
        columnNumber: 7
      }
    )
  ] }, void 0, true, {
    fileName: "<stdin>",
    lineNumber: 210,
    columnNumber: 5
  });
};
const FloatingWord = ({ word, delay, duration, position }) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const progress = spring({
    frame: frame - delay,
    fps,
    config: { damping: 100 },
    durationInFrames: duration
  });
  const opacity = interpolate(
    frame,
    [delay, delay + 20, delay + duration - 20, delay + duration],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const y = interpolate(progress, [0, 1], [height * 0.6, position.y]);
  const x = interpolate(progress, [0, 1], [width / 2, position.x]);
  const rotation = interpolate(progress, [0, 1], [0, position.rotation]);
  const scale = interpolate(progress, [0, 1], [0.5, 1]);
  return /* @__PURE__ */ jsxDEV(
    "div",
    {
      style: {
        position: "absolute",
        top: 0,
        left: 0,
        fontSize: "2.5rem",
        fontWeight: "bold",
        color: "#fff",
        opacity,
        transform: `translate(${x}px, ${y}px) rotate(${rotation}deg) scale(${scale})`,
        textShadow: "0 0 20px rgba(255,255,255,0.5)"
      },
      children: word
    },
    void 0,
    false,
    {
      fileName: "<stdin>",
      lineNumber: 283,
      columnNumber: 5
    }
  );
};
const KeyboardKey = ({ char, delay }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const scale = spring({
    frame: frame - delay,
    fps,
    config: { damping: 200 }
  });
  const opacity = interpolate(
    frame,
    [delay, delay + 10, delay + 40, delay + 50],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  return /* @__PURE__ */ jsxDEV(
    "div",
    {
      style: {
        padding: "1rem 1.2rem",
        background: "rgba(255,255,255,0.1)",
        border: "2px solid rgba(255,255,255,0.3)",
        borderRadius: "8px",
        fontSize: "1.5rem",
        fontWeight: "bold",
        color: "#fff",
        transform: `scale(${scale})`,
        opacity,
        boxShadow: "0 4px 20px rgba(255,255,255,0.2)"
      },
      children: char
    },
    void 0,
    false,
    {
      fileName: "<stdin>",
      lineNumber: 319,
      columnNumber: 5
    }
  );
};
const MusicVideo = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const bgColor = "rgb(10, 10, 30)";
  const words = [
    { word: "IMAGINE", src: "/imagine.png" },
    { word: "CREATE", src: "/create.png" },
    { word: "BUILD", src: "/build.png" },
    { word: "DESIGN", src: "/design.png" },
    { word: "CODE", src: "/code.png" },
    { word: "DREAM", src: "/dream.png" },
    { word: "VISUALIZE", src: "/visualize.png" },
    { word: "INNOVATE", src: "/innovate.png" }
  ];
  const positions = React.useMemo(() => words.map((word, i) => {
    const angle = random(`angle-${i}`) * Math.PI * 2;
    const radius = width * 0.4 + random(`radius-${i}`) * 100;
    return {
      x: width / 2 + Math.cos(angle) * radius,
      y: height / 2 + Math.sin(angle) * radius,
      rotation: random(`rotation-${i}`) * 60 - 30
    };
  }), [width, height]);
  const audioSrc = "/WebSim Bounce - Type What You Want - Sonauto(1).ogg";
  return /* @__PURE__ */ jsxDEV(AbsoluteFill, { style: { backgroundColor: bgColor }, children: [
    /* @__PURE__ */ jsxDEV(Audio, { src: audioSrc }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 371,
      columnNumber: 7
    }),
    /* @__PURE__ */ jsxDEV(BackgroundShader, {}, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 372,
      columnNumber: 7
    }),
    /* @__PURE__ */ jsxDEV(Sequence, { from: 0, durationInFrames: 360, children: /* @__PURE__ */ jsxDEV(AudioVisualizer, { audioSrc }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 376,
      columnNumber: 9
    }) }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 375,
      columnNumber: 7
    }),
    /* @__PURE__ */ jsxDEV(Sequence, { from: 0, durationInFrames: 180, children: /* @__PURE__ */ jsxDEV(
      AbsoluteFill,
      {
        style: {
          justifyContent: "center",
          alignItems: "center",
          fontSize: "3.5rem",
          fontWeight: "bold",
          color: "#fff",
          textAlign: "center",
          padding: "2rem"
        },
        children: /* @__PURE__ */ jsxDEV(TypedText, { text: "JUST TYPE", startFrame: 30, speed: 3 }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 391,
          columnNumber: 11
        })
      },
      void 0,
      false,
      {
        fileName: "<stdin>",
        lineNumber: 380,
        columnNumber: 9
      }
    ) }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 379,
      columnNumber: 7
    }),
    /* @__PURE__ */ jsxDEV(Sequence, { from: 180, durationInFrames: 180, children: /* @__PURE__ */ jsxDEV(
      AbsoluteFill,
      {
        style: {
          justifyContent: "center",
          alignItems: "center",
          fontSize: "3rem",
          fontWeight: "bold",
          color: "#fff",
          textAlign: "center",
          padding: "2rem"
        },
        children: /* @__PURE__ */ jsxDEV(TypedText, { text: "WHAT YOU WANT", startFrame: 0, speed: 3 }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 407,
          columnNumber: 11
        })
      },
      void 0,
      false,
      {
        fileName: "<stdin>",
        lineNumber: 396,
        columnNumber: 9
      }
    ) }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 395,
      columnNumber: 7
    }),
    /* @__PURE__ */ jsxDEV(Sequence, { from: 360, durationInFrames: 900, children: /* @__PURE__ */ jsxDEV(TransitionSeries, { children: words.map((item, i) => /* @__PURE__ */ jsxDEV(React.Fragment, { children: [
      /* @__PURE__ */ jsxDEV(TransitionSeries.Sequence, { durationInFrames: 90, children: /* @__PURE__ */ jsxDEV(ImageSlide, { word: item.word, imageSrc: item.src }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 417,
        columnNumber: 17
      }) }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 416,
        columnNumber: 15
      }),
      i < words.length - 1 && /* @__PURE__ */ jsxDEV(
        TransitionSeries.Transition,
        {
          timing: linearTiming({ durationInFrames: 30 }),
          presentation: fade()
        },
        void 0,
        false,
        {
          fileName: "<stdin>",
          lineNumber: 420,
          columnNumber: 17
        }
      )
    ] }, i, true, {
      fileName: "<stdin>",
      lineNumber: 415,
      columnNumber: 13
    })) }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 413,
      columnNumber: 9
    }) }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 412,
      columnNumber: 7
    }),
    /* @__PURE__ */ jsxDEV(Sequence, { from: 360, durationInFrames: 900, children: /* @__PURE__ */ jsxDEV(AbsoluteFill, { children: words.map((item, i) => /* @__PURE__ */ jsxDEV(
      FloatingWord,
      {
        word: item.word,
        delay: i * 120 + random(`delay-${i}`) * 30,
        duration: 300,
        position: positions[i]
      },
      i,
      false,
      {
        fileName: "<stdin>",
        lineNumber: 434,
        columnNumber: 13
      }
    )) }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 432,
      columnNumber: 9
    }) }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 431,
      columnNumber: 7
    }),
    /* @__PURE__ */ jsxDEV(Sequence, { from: 1260, durationInFrames: 600, children: /* @__PURE__ */ jsxDEV(
      AbsoluteFill,
      {
        style: {
          justifyContent: "center",
          alignItems: "center",
          gap: "1rem",
          flexWrap: "wrap",
          padding: "2rem"
        },
        children: ["W", "E", "B", "S", "I", "M"].map((char, i) => /* @__PURE__ */ jsxDEV(KeyboardKey, { char, delay: i * 15 }, i, false, {
          fileName: "<stdin>",
          lineNumber: 457,
          columnNumber: 13
        }))
      },
      void 0,
      false,
      {
        fileName: "<stdin>",
        lineNumber: 447,
        columnNumber: 9
      }
    ) }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 446,
      columnNumber: 7
    }),
    /* @__PURE__ */ jsxDEV(Sequence, { from: 1860, durationInFrames: 600, children: /* @__PURE__ */ jsxDEV(
      AbsoluteFill,
      {
        style: {
          justifyContent: "center",
          alignItems: "center",
          fontSize: "2.5rem",
          fontWeight: "bold",
          color: "#fff",
          textAlign: "center",
          padding: "3rem",
          lineHeight: 1.4
        },
        children: /* @__PURE__ */ jsxDEV("div", { children: [
          /* @__PURE__ */ jsxDEV("div", { style: { marginBottom: "2rem" }, children: /* @__PURE__ */ jsxDEV(TypedText, { text: "AI UNDERSTANDS", startFrame: 0, speed: 2 }, void 0, false, {
            fileName: "<stdin>",
            lineNumber: 478,
            columnNumber: 15
          }) }, void 0, false, {
            fileName: "<stdin>",
            lineNumber: 477,
            columnNumber: 13
          }),
          /* @__PURE__ */ jsxDEV("div", { style: { fontSize: "2rem", opacity: 0.8 }, children: /* @__PURE__ */ jsxDEV(TypedText, { text: "YOUR VISION", startFrame: 100, speed: 2 }, void 0, false, {
            fileName: "<stdin>",
            lineNumber: 481,
            columnNumber: 15
          }) }, void 0, false, {
            fileName: "<stdin>",
            lineNumber: 480,
            columnNumber: 13
          })
        ] }, void 0, true, {
          fileName: "<stdin>",
          lineNumber: 476,
          columnNumber: 11
        })
      },
      void 0,
      false,
      {
        fileName: "<stdin>",
        lineNumber: 464,
        columnNumber: 9
      }
    ) }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 463,
      columnNumber: 7
    }),
    /* @__PURE__ */ jsxDEV(Sequence, { from: 2460, durationInFrames: 540, children: /* @__PURE__ */ jsxDEV(
      AbsoluteFill,
      {
        style: {
          justifyContent: "center",
          alignItems: "center",
          fontSize: "3rem",
          fontWeight: "bold",
          color: "#fff",
          textAlign: "center",
          padding: "2rem",
          flexDirection: "column",
          gap: "3rem"
        },
        children: [
          /* @__PURE__ */ jsxDEV("div", { children: /* @__PURE__ */ jsxDEV(TypedText, { text: "NO LIMITS", startFrame: 0, speed: 3 }, void 0, false, {
            fileName: "<stdin>",
            lineNumber: 503,
            columnNumber: 13
          }) }, void 0, false, {
            fileName: "<stdin>",
            lineNumber: 502,
            columnNumber: 11
          }),
          /* @__PURE__ */ jsxDEV("div", { style: { fontSize: "2rem" }, children: /* @__PURE__ */ jsxDEV(TypedText, { text: "NO BOUNDARIES", startFrame: 60, speed: 2 }, void 0, false, {
            fileName: "<stdin>",
            lineNumber: 506,
            columnNumber: 13
          }) }, void 0, false, {
            fileName: "<stdin>",
            lineNumber: 505,
            columnNumber: 11
          }),
          /* @__PURE__ */ jsxDEV("div", { style: { fontSize: "2.5rem" }, children: /* @__PURE__ */ jsxDEV(TypedText, { text: "JUST TYPE", startFrame: 140, speed: 2 }, void 0, false, {
            fileName: "<stdin>",
            lineNumber: 509,
            columnNumber: 13
          }) }, void 0, false, {
            fileName: "<stdin>",
            lineNumber: 508,
            columnNumber: 11
          })
        ]
      },
      void 0,
      true,
      {
        fileName: "<stdin>",
        lineNumber: 489,
        columnNumber: 9
      }
    ) }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 488,
      columnNumber: 7
    }),
    /* @__PURE__ */ jsxDEV(Sequence, { from: 3e3, durationInFrames: 600, children: /* @__PURE__ */ jsxDEV(
      AbsoluteFill,
      {
        style: {
          justifyContent: "center",
          alignItems: "center",
          fontSize: "4rem",
          fontWeight: "bold",
          color: "#fff",
          textAlign: "center",
          padding: "2rem"
        },
        children: /* @__PURE__ */ jsxDEV(
          "div",
          {
            style: {
              opacity: interpolate(
                frame - 3e3,
                [0, 30, 570, 600],
                [0, 1, 1, 0],
                { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
              )
            },
            children: "WEBSIM"
          },
          void 0,
          false,
          {
            fileName: "<stdin>",
            lineNumber: 527,
            columnNumber: 11
          }
        )
      },
      void 0,
      false,
      {
        fileName: "<stdin>",
        lineNumber: 516,
        columnNumber: 9
      }
    ) }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 515,
      columnNumber: 7
    })
  ] }, void 0, true, {
    fileName: "<stdin>",
    lineNumber: 370,
    columnNumber: 5
  });
};
export {
  MusicVideo
};
