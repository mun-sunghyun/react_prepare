/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    // Tailwind의 기본 브레이크포인트를 오버라이드하여 Figma의 분기점에 맞춥니다.
    // Tailwind는 'min-width'를 기준으로 합니다.
    screens: {
      // Figma의 '375' 모드는 기본값(base)으로 간주하고,
      // '768'부터 Tailwind의 'sm' 등으로 매핑합니다.
      'sm': '480px',    // Mobile
      'md': '768px',    // Tablet
      'lg': '1080px',   // Laptop
      'xl': '1440px',   // Desktop
    },
    extend: {
      fontFamily: {      
        'primary': [
          'Inter',
          'Pretendard', 
          'sans-serif', 
        ], 
        'body':['var(--font-body-family)'],
      },   

      fontWeight: {
        'thin': '100',      
        'extralight': '200', 
        'light': '300',     
        'normal': '400',    
        'medium': '500',   
        'semibold': '600',  
        'bold': '700',      
        'extrabold': '800', 
        'black': '900',     
      }, 
      // 1. Spacing (여백) 변수 적용
      // Tailwind의 기본 spacing scale을 확장하여 Figma의 'spacing/' 값을 추가합니다.
      // Tailwind에서는 기본적으로 4의 배수를 사용하지만, 여기서는 Figma 값을 그대로 따릅니다.
      spacing: {
        'xl': 'var(--spacing-xl)', // 1440px 기준 64px
        'lg': 'var(--spacing-lg)', // 1440px 기준 32px
        'md': 'var(--spacing-md)', // 1440px 기준 16px
        'sm': 'var(--spacing-sm)', // 1440px 기준 8px
      },

      // 2. Font Size (글꼴 크기) 및 Line Height (행 높이) 변수 적용
      // Tailwind의 기본 fontSize scale을 확장하여 Figma의 'typo/' 값을 추가합니다.
      // Tailwind는 fontSize 설정 시 [size, { lineHeight, letterSpacing }] 배열을 사용합니다.
      fontSize: {
        // 타이틀 (Title)
        'title': ['var(--typo-title-size)', {
          lineHeight: 'var(--typo-title-lineheight)',
        }],
        // 바디 (Body)
        'body': ['var(--typo-body-size)', {
          lineHeight: 'var(--typo-body-lineheight)',
        }],
      },

      // 3. Grid Columns (컬럼 수)는 Tailwind에서 직접 사용하기 어렵기 때문에,
      // CSS 변수 또는 유틸리티로 매핑하는 것이 일반적입니다.
      // 여기서는 Custom CSS 변수를 사용하는 것으로 가정합니다.
      // Tailwind의 기본 grid-cols를 오버라이드 하지 않고 CSS 변수를 참고하여 구현합니다.
    },
  },
  plugins: [],
}

// // 1. 기본 타이포그래피 적용 (폰트 패밀리, 크기, 굵기)
// <h1 class="font-primary text-title font-bold">
// // font-primary: Inter/Pretendard 폰트 패밀리 적용
// // text-title: CSS 변수(--typo-title-size, --typo-title-lineheight)에 따른 크기/행 높이 적용 (반응형)
// // font-bold: 굵기 700 적용
// 제목입니다
// </h1>

// // 2. 반응형 여백 적용 (Spacing)
// <div class="p-md lg:p-xl space-y-lg">
// // p-md: 기본적으로 padding: var(--spacing-md) 적용 (모바일)
// // lg:p-xl: 1080px 이상에서 padding: var(--spacing-xl) 적용 (Laptop 이상)
// // space-y-lg: 수직 간격에 var(--spacing-lg) 적용 (반응형)
// </div>

// // 3. 반응형 폰트 크기 예시 (자동 전환)
// <p class="font-primary text-body font-normal">
// // text-body: 폰트 크기가 자동으로 분기점(sm, md, lg, xl)에 따라 변경됩니다.
// // 375px: size: 14px, lh: 20px
// // 1440px: size: 18px, lh: 28px
// 설명 문구입니다. 화면 크기에 따라 이 텍스트의 크기가 자동으로 바뀝니다.
// </p>

// // 4. Breakpoint 오버라이드 예시
// <div class="w-1/2 sm:w-1/3 md:w-1/4">
// // w-1/2: 0px ~ 479px (기본)
// // sm:w-1/3: 480px 이상
// // md:w-1/4: 768px 이상
// </div>