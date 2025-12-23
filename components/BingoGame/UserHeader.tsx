'use client';

import Image from 'next/image';
import type { User } from '../../lib/auth';
import { getProfileImagePath } from '../../lib/auth';
import {
  Header,
  HelpButton,
  LogoutButton,
  ProfileImage,
  UserInfo,
  UserName,
} from './BingoGame.styles';

interface UserHeaderProps {
  user: User;
  isAdmin: boolean;
  onLogout: () => void;
  onProfileClick: () => void;
  onNameClick: () => void;
  onHelpClick: () => void;
}

export function UserHeader({
  user,
  isAdmin,
  onLogout,
  onProfileClick,
  onNameClick,
  onHelpClick,
}: UserHeaderProps) {
  return (
    <>
      {!isAdmin && (
        <HelpButton
          type="button"
          onClick={onHelpClick}
          aria-label="도움말 보기"
        >
          도움말
        </HelpButton>
      )}
      <Header>
        <UserInfo>
          <ProfileImage
            onClick={onProfileClick}
            style={{ cursor: 'pointer' }}
            aria-label="프로필 이미지 변경"
          >
            <Image
              src={getProfileImagePath(user.profile_image || 'Nahida')}
              alt={`${user.name} 프로필 이미지`}
              width={36}
              height={36}
              style={{ borderRadius: '50%', objectFit: 'cover' }}
            />
          </ProfileImage>
          <UserName
            onClick={onNameClick}
            style={{ cursor: 'pointer' }}
            aria-label="닉네임 변경"
          >
            {user.name}
          </UserName>
          <LogoutButton onClick={onLogout} aria-label="로그아웃">
            로그아웃
          </LogoutButton>
        </UserInfo>
      </Header>
    </>
  );
}
