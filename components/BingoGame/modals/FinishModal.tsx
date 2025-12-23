'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import { getProfileImagePath } from '../../../lib/auth';
import {
  resetGame,
  subscribeToGameState,
  type Player,
} from '../../../lib/game';
import { getRankAtIndex } from '../../../lib/ranking';
import {
  ConfirmDialog,
  ConfirmDialogButtons,
  ConfirmDialogText,
  ConfirmDialogTitle,
  CountdownText,
  ModalContent,
  ModalOverlay,
  ModalTitle,
  MyRankDisplay,
  RankingItem,
  RankingList,
  RestartButton,
  WinnerName,
} from '../BingoGame.styles';
import React from 'react';

interface FinishModalProps {
  isOpen: boolean;
  finalRanking: Player[];
  userId: number;
  isAdmin: boolean;
  onReset: () => void;
}

type ConfirmAction = 'restart' | null;

export function FinishModal({
  isOpen,
  finalRanking,
  userId,
  isAdmin,
  onReset,
}: FinishModalProps) {
  const [confirmAction, setConfirmAction] = useState<ConfirmAction>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  // 게임 재시작 감지 - 게임이 리셋되면 모달 자동 닫기
  useEffect(() => {
    if (!isOpen) return;

    const subscription = subscribeToGameState((state) => {
      // 게임이 리셋되었거나 다시 시작되면 모달 닫기
      if (!state.is_finished) {
        onReset();
      }
    });

    return () => {
      void subscription.unsubscribe();
    };
  }, [isOpen, onReset]);

  if (!isOpen) return null;

  const topPlayers = finalRanking.filter((_, index) => {
    const rank = getRankAtIndex({ index, players: finalRanking });
    return rank <= 3;
  });

  const myIndex = finalRanking.findIndex((p) => p.id === userId);
  const myRank =
    myIndex !== -1
      ? getRankAtIndex({ index: myIndex, players: finalRanking })
      : null;

  const isWinner = myRank === 1;
  const firstRankNames = finalRanking
    .filter(
      (_, index) => getRankAtIndex({ index, players: finalRanking }) === 1,
    )
    .map((p) => p.name);

  const handleRestart = async () => {
    setIsProcessing(true);
    // 게임 전체 초기화 (보드, 점수, 순서 모두 리셋)
    await resetGame();
    setConfirmAction(null);
    setIsProcessing(false);
    onReset();
  };

  // 확인 다이얼로그 (재시작 전용)
  if (confirmAction === 'restart') {
    return (
      <ModalOverlay>
        <ConfirmDialog>
          <ConfirmDialogTitle>게임 재시작</ConfirmDialogTitle>
          <ConfirmDialogText>
            모든 플레이어의 보드와 점수를 초기화하고 새 게임을 준비합니다.
            {'\n'}보드는 비워진 상태로 대기 화면으로 돌아갑니다.
          </ConfirmDialogText>
          <ConfirmDialogButtons>
            <RestartButton
              onClick={() => void handleRestart()}
              disabled={isProcessing}
            >
              {isProcessing ? '처리 중...' : '확인'}
            </RestartButton>
            <RestartButton
              onClick={() => setConfirmAction(null)}
              disabled={isProcessing}
              style={{ backgroundColor: '#3F4147' }}
            >
              취소
            </RestartButton>
          </ConfirmDialogButtons>
        </ConfirmDialog>
      </ModalOverlay>
    );
  }

  return (
    <ModalOverlay>
      <ModalContent>
        <ModalTitle>게임 종료!</ModalTitle>
        {firstRankNames.length > 1 && (
          <WinnerName>{`공동 1등: ${firstRankNames.join(', ')}`}</WinnerName>
        )}
        {firstRankNames.length === 1 && isWinner && (
          <WinnerName>축하합니다! 우승하셨습니다!</WinnerName>
        )}
        <RankingList>
          {topPlayers.map((player) => {
            const playerIndex = finalRanking.findIndex(
              (p) => p.id === player.id,
            );
            const rank = getRankAtIndex({
              index: playerIndex,
              players: finalRanking,
            });
            return (
              <RankingItem
                key={player.id}
                rank={rank <= 3 ? (rank as 1 | 2 | 3) : undefined}
              >
                <span
                  style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
                >
                  {rank === 1 ? '🥇' : rank === 2 ? '🥈' : '🥉'}
                  <Image
                    src={getProfileImagePath(player.profile_image || 'Nahida')}
                    alt={player.name}
                    width={24}
                    height={24}
                    style={{ borderRadius: '50%' }}
                  />
                  {player.name}
                </span>
                <span>{player.score}줄</span>
              </RankingItem>
            );
          })}
        </RankingList>

        {myRank !== null && (
          <MyRankDisplay style={{ marginBottom: '16px' }}>
            내 순위: {myRank}위 ({finalRanking[myIndex]?.score ?? 0}줄)
          </MyRankDisplay>
        )}

        {isAdmin && (
          <RestartButton onClick={() => setConfirmAction('restart')}>
            게임 재시작
          </RestartButton>
        )}

        {!isAdmin && (
          <CountdownText style={{ color: '#888' }}>
            관리자가 게임을 초기화할 때까지 대기 중...
          </CountdownText>
        )}
      </ModalContent>
    </ModalOverlay>
  );
}
