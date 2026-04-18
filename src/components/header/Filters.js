import { useCallback, useEffect, useMemo, useState } from 'react';
import styled from 'styled-components';
import { useData } from '../providers';

const emptyLocal = () => ({
  name: '',
  status: '',
  gender: '',
  species: ''
});

export function Filters() {
  const { query, applyQuery, resetQuery } = useData();
  const [local, setLocal] = useState(emptyLocal());

  useEffect(() => {
    setLocal({
      name: query.name,
      status: query.status,
      gender: query.gender,
      species: query.species
    });
  }, [query]);

  const onNameChange = useCallback((e) => {
    const value = e.target.value;
    setLocal((s) => ({ ...s, name: value }));
  }, []);

  const onSpeciesChange = useCallback((e) => {
    const value = e.target.value;
    setLocal((s) => ({ ...s, species: value }));
  }, []);

  const onStatusChange = useCallback((e) => {
    const value = e.target.value;
    setLocal((s) => ({ ...s, status: value }));
  }, []);

  const onGenderChange = useCallback((e) => {
    const value = e.target.value;
    setLocal((s) => ({ ...s, gender: value }));
  }, []);

  const handleApply = useCallback(() => {
    applyQuery({ ...local });
  }, [applyQuery, local]);

  const handleReset = useCallback(() => {
    resetQuery();
  }, [resetQuery]);

  const isDirty = useMemo(() => {
    return (
      local.name !== query.name ||
      local.status !== query.status ||
      local.gender !== query.gender ||
      local.species !== query.species
    );
  }, [local, query]);

  return (
    <FiltersBar>
      <Field>
        <Label htmlFor="filter-name">Имя</Label>
        <Input
          id="filter-name"
          value={local.name}
          onChange={onNameChange}
          placeholder="Rick, Morty…"
        />
      </Field>

      <Field>
        <Label htmlFor="filter-species">Вид</Label>
        <Input
          id="filter-species"
          value={local.species}
          onChange={onSpeciesChange}
          placeholder="Human, Alien…"
        />
      </Field>

      <Field>
        <Label htmlFor="filter-status">Статус</Label>
        <Select
          id="filter-status"
          value={local.status}
          onChange={onStatusChange}
        >
          <option value="">Любой</option>
          <option value="alive">Жив</option>
          <option value="dead">Мёртв</option>
          <option value="unknown">Неизвестно</option>
        </Select>
      </Field>

      <Field>
        <Label htmlFor="filter-gender">Пол</Label>
        <Select
          id="filter-gender"
          value={local.gender}
          onChange={onGenderChange}
        >
          <option value="">Любой</option>
          <option value="female">Женский</option>
          <option value="male">Мужской</option>
          <option value="genderless">Бесполый</option>
          <option value="unknown">Неизвестно</option>
        </Select>
      </Field>

      <Actions>
        <ActionButton type="button" onClick={handleApply} disabled={!isDirty}>
          Применить
        </ActionButton>
        <GhostButton type="button" onClick={handleReset}>
          Сбросить
        </GhostButton>
      </Actions>
    </FiltersBar>
  );
}

const FiltersBar = styled.div`
  width: 100%;
  max-width: 900px;
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  align-items: flex-end;
  justify-content: center;
  padding: 0 12px 8px;
`;

const Field = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 140px;
`;

const Label = styled.label`
  color: #9ec3d9;
  font-size: 13px;
`;

const Input = styled.input`
  background: #1b2a3d;
  border: 1px solid #83bf46;
  border-radius: 8px;
  color: #fff;
  padding: 8px 10px;
  font-size: 14px;

  &::placeholder {
    color: #6a7a8c;
  }
`;

const Select = styled.select`
  background: #1b2a3d;
  border: 1px solid #83bf46;
  border-radius: 8px;
  color: #fff;
  padding: 8px 10px;
  font-size: 14px;
`;

const Actions = styled.div`
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
`;

const ActionButton = styled.button`
  cursor: pointer;
  background: #83bf46;
  color: #0d1520;
  border: none;
  border-radius: 8px;
  padding: 10px 18px;
  font-weight: 600;
  font-size: 14px;

  &:disabled {
    cursor: not-allowed;
    opacity: 0.5;
  }
`;

const GhostButton = styled(ActionButton)`
  background: transparent;
  color: #83bf46;
  border: 1px solid #83bf46;
`;
