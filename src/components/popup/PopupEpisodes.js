import { useEffect, useState } from 'react';
import styled, { css } from 'styled-components';
import axios from 'axios';
import { Loader, Text } from '../common';

const API_EPISODES_URL = 'https://rickandmortyapi.com/api/episode';

export function PopupEpisodes({ episodes }) {
  const [series, setSeries] = useState([]);
  const [isFetching, setIsFetching] = useState(false);

  useEffect(() => {
    let cancelled = false;

    if (!episodes?.length) {
      setSeries([]);
      setIsFetching(false);

      return () => {
        cancelled = true;
      };
    }

    setIsFetching(true);

    const episodesIds = episodes
      .map((ep) => ep.match(/\d+$/)?.[0])
      .filter(Boolean);

    if (!episodesIds.length) {
      setSeries([]);
      setIsFetching(false);

      return () => {
        cancelled = true;
      };
    }

    axios
      .get(`${API_EPISODES_URL}/${episodesIds.join(',')}`)
      .then(({ data }) => {
        if (cancelled) {
          return;
        }

        if (episodes.length === 1) {
          setSeries([data]);
        } else {
          setSeries(data);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setSeries([]);
        }
      })
      .finally(() => {
        if (!cancelled) {
          setIsFetching(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [episodes]);

  if (isFetching) {
    return <Loader />;
  }

  if (!series.length) {
    return null;
  }

  return (
    <PopupEpisodesContainer>
      <Text>Participated in episodes:</Text>

      <StyledPopupEpisodes $episodeCount={series.length}>
        {series.map(({ id, name, episode }) => (
          <Episode key={id}>
            <EpisodeMarking>
              {episode
                .replace(/S0?(\d+)/, 'Season $1 - ')
                .replace(/E0?(\d+)/, 'Ep. $1')}
            </EpisodeMarking>
            {name}
          </Episode>
        ))}
      </StyledPopupEpisodes>
    </PopupEpisodesContainer>
  );
}

const PopupEpisodesContainer = styled.div``;

const StyledPopupEpisodes = styled.div`
  display: flex;
  flex-direction: column;

  ${({ $episodeCount }) =>
    $episodeCount > 20 &&
    css`
      display: grid;
      grid-auto-flow: column;
      grid-template-columns: 1fr 1fr;
      grid-template-rows: repeat(${Math.ceil($episodeCount / 2)}, 1fr);

      & p {
        width: 95%;
        border-bottom: 2px solid #eee;
      }

      & span {
        margin-bottom: 0;
      }

      @media (max-width: 600px) {
        grid-template-columns: 1fr;
        grid-template-rows: repeat(${$episodeCount}, 1fr);

        & span {
          margin-bottom: 10px;
        }
      }
    `};
`;

const Episode = styled.p`
  width: 100%;
  display: grid;
  align-items: center;
  padding: 10px 0;
`;

const EpisodeMarking = styled.span`
  margin-bottom: 8px;
  color: #83bf46;
`;
