import styled from 'styled-components'

export const MusicListItem = styled.li`
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  margin-bottom: 20px;
`

export const TrackInfoContainer = styled.div`
  display: flex;
  align-items: center;
`

export const MusicTrackImage = styled.img`
  width: 80px;
  height: 80px;
  border-radius: 4px;
  object-fit: cover;
`

export const NameGenreContainer = styled.div`
  display: flex;
  flex-direction: column;
  margin-left: 16px;
`

export const Name = styled.p`
  color: #ffffff;
  font-family: 'Roboto';
  font-size: 16px;
  font-weight: 500;
  margin: 0 0 8px 0;
`

export const Genre = styled.p`
  color: #cbd2d9;
  font-family: 'Roboto';
  font-size: 14px;
  margin: 0;
`

export const DurationDeleteContainer = styled.div`
  display: flex;
  align-items: center;
`

export const Duration = styled.p`
  color: #ffffff;
  font-family: 'Roboto';
  font-size: 14px;
  margin: 0 25px 0 0;
`

export const DeleteButton = styled.button`
  background-color: transparent;
  border: none;
  outline: none;
  cursor: pointer;
  color: #ffffff;
  padding: 8px;
`
