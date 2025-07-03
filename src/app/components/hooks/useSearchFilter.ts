import { useState } from 'react';

interface SearchFilter {
  searchTerm: string;
  selectedCategory: string;
  locationFilter: string;
}

export const useSearchFilter = (initialValues?: Partial<SearchFilter>) => {
  const [searchTerm, setSearchTerm] = useState(initialValues?.searchTerm || '');
  const [selectedCategory, setSelectedCategory] = useState(initialValues?.selectedCategory || '');
  const [locationFilter, setLocationFilter] = useState(initialValues?.locationFilter || '');

  const resetFilters = () => {
    setSearchTerm('');
    setSelectedCategory('');
    setLocationFilter('');
  };

  return {
    searchTerm,
    setSearchTerm,
    selectedCategory,
    setSelectedCategory,
    locationFilter,
    setLocationFilter,
    resetFilters,
  };
};
