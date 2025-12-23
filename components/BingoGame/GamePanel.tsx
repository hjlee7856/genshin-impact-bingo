'use client';

import { useRef } from 'react';
import { Player } from '../../lib/game';
import { BingoBoard } from '../BingoBoard/BingoBoard';
import {
  BoardActionButton,
  BoardActionDangerButton,
  BoardActions,
  DrawnNameDisplay,
  DrawnNamesList,
  DrawnNamesSection,
  DrawnNamesTitle,
  DrawnNameTag,
  GamePanelContainer,
  GameStatus,
  ReadyButton,
  ReadySection,
  StatusText,
  TurnInfo,
  TurnSection,
} from './BingoGame.styles';

interface GamePanelProps {
  gameState: any;
  players: Player[];
  user: any;
  myPlayer: Player | undefined;
  isMyTurn: boolean;
  isDrawing: boolean;
  characterNames: string[];
  characterEnNames: string[];
  localBoard: (string | null)[];
  setShowBoardClearConfirm: (show: boolean) => void;
  handleSelectDraw: (name: string) => void;
  handleToggleReady: () => void;
  handleJoinGame: () => void;
  boardActions: any;
  setBoardActions: (actions: any) => void;
  setLocalBoard: (board: (string | null)[]) => void;
}

export default function GamePanel({
  gameState,
  players,
  user,
  myPlayer,
  isMyTurn,
  isDrawing,
  characterNames,
  characterEnNames,
  localBoard,
  setShowBoardClearConfirm,
  handleSelectDraw,
  handleToggleReady,
  handleJoinGame,
  boardActions,
  setBoardActions,
  setLocalBoard,
}: GamePanelProps) {
  const drawnNamesListRef = useRef<HTMLDivElement>(null);

  const lastDrawnName = gameState?.drawn_names.at(-1);
  const currentTurnPlayer = players.find(
    (p) => p.order === gameState?.current_order,
  );

  return (
    <GamePanelContainer>
      {!gameState?.is_started && (
        <ReadySection>
          <GameStatus>
            <StatusText isReady={myPlayer?.is_ready}>
              {myPlayer?.is_ready
                ? '다른 유저를 기다리는 중'
                : '보드를 채우고 준비 버튼을 눌러주세요!'}
            </StatusText>
          </GameStatus>
          <BoardActions>
            {!myPlayer?.is_ready && (
              <BoardActionDangerButton
                onClick={() => setShowBoardClearConfirm(true)}
              >
                보드 초기화
              </BoardActionDangerButton>
            )}
            {!myPlayer?.is_ready && (
              <BoardActionButton onClick={() => boardActions?.fillRandom()}>
                랜덤 채우기
              </BoardActionButton>
            )}
            <ReadyButton
              isReady={myPlayer?.is_ready ?? false}
              onClick={handleToggleReady}
              disabled={
                localBoard.filter((item) => item !== null && item !== '')
                  .length !== 25
              }
            >
              {myPlayer?.is_ready ? '준비 완료!' : '준비하기'}
            </ReadyButton>
          </BoardActions>
        </ReadySection>
      )}

      {gameState?.is_started && (
        <TurnSection>
          <GameStatus>
            {lastDrawnName && (
              <DrawnNameDisplay isLatest>
                마지막 뽑힌 이름: <strong>{lastDrawnName}</strong>
              </DrawnNameDisplay>
            )}
          </GameStatus>
          <TurnInfo>
            현재 턴:{' '}
            <strong style={{ color: '#3BA55C' }}>
              {currentTurnPlayer?.name || '대기 중'}
            </strong>
          </TurnInfo>

          {isMyTurn && (
            <TurnInfo isMyTurn>
              이름을 뽑을 차례입니다!
              <br />
              보드에서 이름을 선택하세요.
            </TurnInfo>
          )}
          {!isMyTurn && myPlayer?.order !== 0 && (
            <TurnInfo>
              <strong style={{ color: '#FFD700' }}>
                {currentTurnPlayer?.name || '대기 중'}
              </strong>
              {` 님이 이름을 뽑고 있습니다.`}
            </TurnInfo>
          )}
          {!isMyTurn && myPlayer?.order === 0 && (
            <>
              <TurnInfo>
                {`보드를 완성하면 게임에 참여할 수 있습니다 (${localBoard.filter((item) => item !== null && item !== '').length}/25)`}
              </TurnInfo>
              <BoardActions>
                {!myPlayer?.is_ready && (
                  <BoardActionDangerButton
                    onClick={() => setShowBoardClearConfirm(true)}
                  >
                    보드 초기화
                  </BoardActionDangerButton>
                )}
                <BoardActionButton onClick={() => boardActions?.fillRandom()}>
                  랜덤 채우기
                </BoardActionButton>
                {localBoard.filter((item) => item !== null && item !== '')
                  .length === 25 && (
                  <BoardActionButton onClick={handleJoinGame}>
                    게임 참여하기
                  </BoardActionButton>
                )}
              </BoardActions>
            </>
          )}
        </TurnSection>
      )}

      <BingoBoard
        characterNames={characterNames}
        characterEnNames={characterEnNames}
        userId={user.id}
        isGameStarted={gameState?.is_started ?? false}
        drawnNames={gameState?.drawn_names ?? []}
        playerOrder={myPlayer?.order ?? 0}
        isMyTurn={isMyTurn ?? false}
        isDrawing={isDrawing}
        onSelectForDraw={handleSelectDraw}
        onRegisterActions={setBoardActions}
        onBoardChange={setLocalBoard}
      />

      {gameState?.is_started && gameState.drawn_names.length > 0 && (
        <DrawnNamesSection>
          <DrawnNamesTitle>
            뽑은 이름 ({gameState.drawn_names.length}개)
          </DrawnNamesTitle>
          <DrawnNamesList ref={drawnNamesListRef}>
            {gameState.drawn_names.map((name, index) => (
              <DrawnNameTag
                key={`${name}-${index}`}
                isLatest={index === gameState.drawn_names.length - 1}
              >
                {name}
              </DrawnNameTag>
            ))}
          </DrawnNamesList>
        </DrawnNamesSection>
      )}
    </GamePanelContainer>
  );
}
