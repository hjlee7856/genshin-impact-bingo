import { styled } from '@/styled-system/jsx';

export const Page = styled('div', {
  base: {
    position: 'relative',
    backgroundColor: 'var(--bingo-page-bg)',
    color: 'var(--bingo-text)',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    boxSizing: 'border-box',
    height: '100dvh',
    overflow: 'hidden',
    padding: '16px 12px',
    // 모바일 가로모드 지원
    '@media (max-width: 896px) and (orientation: landscape)': {
      padding: '12px 16px',
      height: '100dvh',
    },
  },
});

export const Title = styled('h1', {
  base: {
    textAlign: 'center',
    fontSize: '32px',
    fontWeight: 'bold',
    color: 'var(--bingo-text)',
    marginBottom: '12px',
    marginTop: { mdDown: '32px' },
    flexShrink: 0,
    // 모바일 가로모드
    '@media (max-width: 896px) and (orientation: landscape)': {
      fontSize: '24px',
      marginTop: '16px',
      marginBottom: '8px',
    },
  },
});
