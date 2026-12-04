import styled from 'styled-components'

export const BgContainer = styled.div`
  min-height: 100vh;
  background-color: #152850;
  font-family: 'Roboto';
`

export const ArtistBg = styled.div`
  height: 40vh;
  background-image: url('https://assets.ccbp.in/frontend/react-js/music-playlist/ed-sheeran-bg.png');
  background-size: cover;
  background-position: center;
  display: flex;
  align-items: flex-end;
  padding: 40px;
`

export const ArtistName = styled.h1`
  color: #ffffff;
  font-size: 40px;
  font-weight: 600;
  margin: 0;
`

export const ArtistInfo = styled.p`
  font-size: 20px;
  font-weight: 400;
`

export const PlayListContainer = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 30px 40px 20px;
`

export const PlayListHeading = styled.h1`
  color: #ffffff;
  font-size: 28px;
  font-weight: 600;
  margin: 0;
`

export const SearchInput = styled.input`
  width: 280px;
  height: 40px;
  padding: 0 15px;
  border: 1px solid #cbd2d9;
  border-radius: 4px;
  outline: none;
  background-color: transparent;
  color: #ffffff;
  font-family: 'Roboto';
  font-size: 14px;

  &::placeholder {
    color: #cbd2d9;
  }
`

export const MusicList = styled.ul`
  list-style-type: none;
  margin: 0;
  padding: 0 40px 30px;
`

export const EmptyContainer = styled.div`
  min-height: 300px;
  display: flex;
  justify-content: center;
  align-items: center;
`

export const NoSongsText = styled.p`
  color: #ffffff;
  font-family: 'Roboto';
  font-size: 24px;
  font-weight: 500;
`
