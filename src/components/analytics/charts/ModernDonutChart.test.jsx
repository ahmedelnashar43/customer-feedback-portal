import { render } from '@testing-library/react';
import React from 'react';
import ModernDonutChart from './ModernDonutChart';

describe('ModernDonutChart', () => {
  it('renders safely when data is undefined', () => {
    expect(() => render(<ModernDonutChart data={undefined} />)).not.toThrow();
  });
});
