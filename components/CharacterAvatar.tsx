'use client';

import { Character } from '@/lib/types';

interface CharacterAvatarProps {
  character: Character;
  size?: 'xs' | 'sm' | 'md' | 'lg';
  mood?: 'idle' | 'cheering' | 'thinking' | 'oops';
  className?: string;
}

const SIZE_MAP = {
  xs: 44,
  sm: 56,
  md: 96,
  lg: 116,
};

export default function CharacterAvatar({
  character,
  size = 'md',
  mood = 'idle',
  className = '',
}: CharacterAvatarProps) {
  const px = SIZE_MAP[size];
  const { traits } = character;

  const renderBackHair = () => {
    switch (traits.hairStyle) {
      case 'long-wavy':
        return (
          <path
            d="M22 48 C18 70, 18 96, 26 108 L94 108 C102 96, 102 70, 98 48 C96 24, 24 24, 22 48 Z"
            fill={traits.hairColor}
          />
        );
      case 'ponytail':
        return (
          <g>
            <path
              d="M84 44 C104 42, 110 68, 96 92 C90 84, 88 70, 82 56 Z"
              fill={traits.hairColor}
            />
            <circle cx="86" cy="46" r="5" fill={traits.shirtColor} />
          </g>
        );
      case 'braids':
        return (
          <g fill={traits.hairColor}>
            <ellipse cx="26" cy="72" rx="7" ry="11" />
            <ellipse cx="25" cy="88" rx="6" ry="9" />
            <ellipse cx="25" cy="101" rx="5" ry="7" />
            <ellipse cx="94" cy="72" rx="7" ry="11" />
            <ellipse cx="95" cy="88" rx="6" ry="9" />
            <ellipse cx="95" cy="101" rx="5" ry="7" />
            <circle cx="25" cy="106" r="3.5" fill={traits.shirtColor} />
            <circle cx="95" cy="106" r="3.5" fill={traits.shirtColor} />
          </g>
        );
      case 'headband-straight':
        return (
          <path
            d="M24 44 L20 106 L100 106 L96 44 C92 22, 28 22, 24 44 Z"
            fill={traits.hairColor}
          />
        );
      case 'bob-bangs':
        return (
          <path
            d="M23 50 C20 72, 22 86, 30 92 L90 92 C98 86, 100 72, 97 50 C95 22, 25 22, 23 50 Z"
            fill={traits.hairColor}
          />
        );
      case 'twin-buns':
        return (
          <g fill={traits.hairColor}>
            <circle cx="26" cy="30" r="14" />
            <circle cx="94" cy="30" r="14" />
          </g>
        );
      case 'curly-puff':
        return (
          <g fill={traits.hairColor}>
            <circle cx="26" cy="48" r="14" />
            <circle cx="94" cy="48" r="14" />
            <circle cx="34" cy="30" r="15" />
            <circle cx="86" cy="30" r="15" />
            <circle cx="60" cy="24" r="17" />
          </g>
        );
      default:
        return null;
    }
  };

  const renderFrontHair = () => {
    switch (traits.hairStyle) {
      case 'short-spiky':
        return (
          <path
            d="M28 50 C28 28, 42 18, 60 18 C78 18, 92 28, 92 50 C86 38, 78 34, 72 38 L66 26 L58 38 L50 25 L43 38 C36 35, 31 40, 28 50 Z"
            fill={traits.hairColor}
          />
        );
      case 'curly-top':
        return (
          <g fill={traits.hairColor}>
            <circle cx="38" cy="32" r="12" />
            <circle cx="52" cy="26" r="13" />
            <circle cx="68" cy="26" r="13" />
            <circle cx="82" cy="32" r="12" />
            <circle cx="31" cy="44" r="8" />
            <circle cx="89" cy="44" r="8" />
          </g>
        );
      case 'side-part':
        return (
          <path
            d="M28 52 C26 28, 42 20, 62 20 C80 20, 92 30, 92 52 C85 38, 68 32, 48 36 C38 38, 32 44, 28 52 Z"
            fill={traits.hairColor}
          />
        );
      case 'buzz-neat':
        return (
          <path
            d="M30 50 C30 28, 42 22, 60 22 C78 22, 90 28, 90 50 C84 37, 74 34, 60 34 C46 34, 36 37, 30 50 Z"
            fill={traits.hairColor}
          />
        );
      case 'swept-front':
        return (
          <path
            d="M28 52 C28 26, 44 19, 62 20 C82 21, 93 32, 92 52 C82 40, 62 38, 42 42 C34 44, 30 48, 28 52 Z"
            fill={traits.hairColor}
          />
        );
      case 'messy-fluffy':
        return (
          <path
            d="M27 52 C25 28, 40 17, 60 18 C80 17, 94 28, 93 52 C87 40, 80 42, 74 35 C66 43, 56 36, 48 42 C40 36, 33 42, 27 52 Z"
            fill={traits.hairColor}
          />
        );
      case 'cap-forward':
        return (
          <g>
            <path
              d="M29 48 C30 24, 44 18, 60 18 C76 18, 90 24, 91 48 Z"
              fill={traits.shirtColor}
            />
            <path
              d="M28 45 C44 37, 76 37, 96 46 C86 50, 44 48, 28 45 Z"
              fill="#047857"
            />
            <circle cx="60" cy="29" r="5" fill="#FFFFFF" opacity="0.9" />
          </g>
        );
      case 'long-wavy':
      case 'ponytail':
      case 'braids':
        return (
          <path
            d="M28 52 C28 28, 44 20, 60 20 C76 20, 92 28, 92 52 C84 36, 68 33, 60 40 C52 33, 36 36, 28 52 Z"
            fill={traits.hairColor}
          />
        );
      case 'twin-buns':
        return (
          <path
            d="M29 52 C29 28, 44 21, 60 21 C76 21, 91 28, 91 52 C82 37, 68 35, 60 42 C52 35, 38 37, 29 52 Z"
            fill={traits.hairColor}
          />
        );
      case 'bob-bangs':
        return (
          <path
            d="M27 50 C28 24, 44 19, 60 19 C76 19, 92 24, 93 50 C84 42, 76 41, 68 41 L52 41 C44 41, 36 42, 27 50 Z"
            fill={traits.hairColor}
          />
        );
      case 'headband-straight':
        return (
          <path
            d="M28 52 C29 26, 44 20, 60 20 C76 20, 91 26, 92 52 C84 36, 72 34, 60 36 C48 34, 36 36, 28 52 Z"
            fill={traits.hairColor}
          />
        );
      case 'curly-puff':
        return (
          <path
            d="M28 52 C32 34, 46 30, 60 32 C74 30, 88 34, 92 52 C84 40, 72 38, 60 40 C48 38, 36 40, 28 52 Z"
            fill={traits.hairColor}
          />
        );
      case 'short-pixie':
        return (
          <path
            d="M28 52 C27 26, 44 18, 62 19 C80 20, 92 30, 92 52 C84 38, 70 36, 56 41 C44 37, 34 42, 28 52 Z"
            fill={traits.hairColor}
          />
        );
      default:
        return null;
    }
  };

  const renderAccessory = () => {
    switch (traits.accessory) {
      case 'glasses': {
        const frameColor = traits.glassesColor || '#334155';
        return (
          <g stroke={frameColor} strokeWidth="2.6" fill="none">
            <rect
              x="35"
              y="52"
              width="20"
              height="15"
              rx="6.5"
              fill="#FFFFFF"
              fillOpacity="0.22"
            />
            <rect
              x="65"
              y="52"
              width="20"
              height="15"
              rx="6.5"
              fill="#FFFFFF"
              fillOpacity="0.22"
            />
            <path d="M55 59 Q60 56 65 59" strokeLinecap="round" />
            <line x1="30" y1="58" x2="35" y2="58" strokeLinecap="round" />
            <line x1="85" y1="58" x2="90" y2="58" strokeLinecap="round" />
          </g>
        );
      }
      case 'freckles':
        return (
          <g fill="#C26A4A" opacity="0.65">
            <circle cx="38" cy="68" r="1.3" />
            <circle cx="42" cy="71" r="1.2" />
            <circle cx="35" cy="71" r="1.1" />
            <circle cx="82" cy="68" r="1.3" />
            <circle cx="78" cy="71" r="1.2" />
            <circle cx="85" cy="71" r="1.1" />
          </g>
        );
      case 'headband':
        return (
          <path
            d="M29 44 C38 26, 82 26, 91 44"
            stroke={traits.shirtColor}
            strokeWidth="5.5"
            strokeLinecap="round"
            fill="none"
          />
        );
      case 'star-pin':
        return (
          <g transform="translate(79, 34)">
            <circle cx="0" cy="0" r="6" fill="#FBBF24" />
            <circle cx="0" cy="0" r="2.5" fill="#FEF3C7" />
          </g>
        );
      case 'bow':
        return (
          <g transform="translate(83, 35)">
            <path d="M0 0 L-8 -5 L-8 5 Z" fill="#FB7185" />
            <path d="M0 0 L8 -5 L8 5 Z" fill="#FB7185" />
            <circle cx="0" cy="0" r="2.8" fill="#FFE4E6" />
          </g>
        );
      default:
        return null;
    }
  };

  const renderMouth = () => {
    if (mood === 'cheering') {
      return (
        <g>
          <path
            d="M49 74 Q60 88 71 74 Z"
            fill="#9F1239"
            stroke="#7F1D1D"
            strokeWidth="1.5"
          />
          <path d="M53 80 Q60 85 67 80 Q60 76 53 80 Z" fill="#FB7185" />
        </g>
      );
    }
    if (mood === 'thinking') {
      return (
        <path
          d="M53 77 Q60 74 67 77"
          stroke="#7C2D12"
          strokeWidth="2.6"
          strokeLinecap="round"
          fill="none"
        />
      );
    }
    if (mood === 'oops') {
      return (
        <ellipse
          cx="60"
          cy="77"
          rx="4.5"
          ry="5.5"
          fill="#9F1239"
          stroke="#7F1D1D"
          strokeWidth="1.5"
        />
      );
    }
    return (
      <path
        d="M50 74 Q60 83 70 74"
        stroke="#7C2D12"
        strokeWidth="2.8"
        strokeLinecap="round"
        fill="none"
      />
    );
  };

  return (
    <svg
      width={px}
      height={px}
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label={character.name}
      className={`shrink-0 rounded-full select-none ${className}`}
    >
      {/* Soft circular backdrop */}
      <circle cx="60" cy="60" r="58" fill={traits.backdropColor} />

      {/* Back Hair */}
      {renderBackHair()}

      {/* Shoulders & Shirt */}
      <path
        d="M24 114 C26 94, 42 88, 60 88 C78 88, 94 94, 96 114 Z"
        fill={traits.shirtColor}
      />
      {/* Shirt collar */}
      <path
        d="M46 90 Q60 100 74 90 L70 96 Q60 104 50 96 Z"
        fill={traits.shirtAccent}
      />

      {/* Neck */}
      <rect
        x="51"
        y="78"
        width="18"
        height="16"
        rx="8"
        fill={traits.skinShadow}
      />

      {/* Ears */}
      <circle cx="29" cy="61" r="6.5" fill={traits.skinShadow} />
      <circle cx="91" cy="61" r="6.5" fill={traits.skinShadow} />

      {/* Head */}
      <rect
        x="30"
        y="27"
        width="60"
        height="62"
        rx="28"
        fill={traits.skinTone}
      />

      {/* Rosy Cheeks */}
      <ellipse
        cx="40"
        cy="67"
        rx="5.5"
        ry="3.2"
        fill="#FB7185"
        opacity="0.35"
      />
      <ellipse
        cx="80"
        cy="67"
        rx="5.5"
        ry="3.2"
        fill="#FB7185"
        opacity="0.35"
      />

      {/* Eyebrows */}
      <path
        d={mood === 'thinking' ? 'M41 50 Q46 47 51 50' : 'M41 51 Q46 48 51 51'}
        stroke={traits.hairColor}
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d={mood === 'thinking' ? 'M69 48 Q74 44 79 48' : 'M69 51 Q74 48 79 51'}
        stroke={traits.hairColor}
        strokeWidth="2.4"
        strokeLinecap="round"
      />

      {/* Eyes */}
      <circle cx="46" cy="59" r="4.5" fill={traits.eyeColor} />
      <circle cx="74" cy="59" r="4.5" fill={traits.eyeColor} />
      <circle cx="47.4" cy="57.4" r="1.6" fill="#FFFFFF" />
      <circle cx="75.4" cy="57.4" r="1.6" fill="#FFFFFF" />

      {/* Nose */}
      <path
        d="M58.5 64 Q60 66.5 61.5 64"
        stroke={traits.skinShadow}
        strokeWidth="2"
        strokeLinecap="round"
      />

      {/* Mouth */}
      {renderMouth()}

      {/* Front Hair */}
      {renderFrontHair()}

      {/* Accessories */}
      {renderAccessory()}
    </svg>
  );
}
