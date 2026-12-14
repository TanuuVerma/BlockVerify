import { beforeEach, describe, expect, it } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import {
  goBack,
  previousPath,
  recordPath,
  resetBackNavigation,
  useBackNavigation,
} from '@/lib/blockverify/back-navigation';

describe('back navigation', () => {
  beforeEach(() => resetBackNavigation());

  it('remembers the page the visitor came from', () => {
    recordPath('/');
    recordPath('/issue');
    recordPath('/documents');
    expect(previousPath()).toBe('/issue');
    expect(goBack()).toBe('/issue');
    expect(previousPath()).toBe('/');
    expect(goBack()).toBe('/');
    expect(previousPath()).toBeNull();
  });

  it('has no previous page when a page is opened directly', () => {
    recordPath('/revocations');
    expect(previousPath()).toBeNull();
    expect(goBack()).toBeNull();
  });

  it('ignores repeat visits to the page already showing', () => {
    recordPath('/issue');
    recordPath('/issue');
    expect(previousPath()).toBeNull();
  });

  it('treats the browser back button as leaving the current page', () => {
    recordPath('/');
    recordPath('/issue');
    recordPath('/documents');
    recordPath('/issue');
    expect(previousPath()).toBe('/');
    expect(goBack()).toBe('/');
  });

  it('drops the forward page when a new page opens after going back', () => {
    recordPath('/');
    recordPath('/issue');
    recordPath('/documents');
    recordPath('/issue');
    recordPath('/settings');
    expect(previousPath()).toBe('/issue');
    expect(goBack()).toBe('/issue');
    expect(previousPath()).toBe('/');
  });

  it('keeps the hook value in step with the recorded pages', () => {
    recordPath('/');
    recordPath('/history');
    const { result } = renderHook(() => useBackNavigation());
    expect(result.current.backTo).toBe('/');
    act(() => {
      expect(goBack()).toBe('/');
    });
    expect(result.current.backTo).toBeNull();
  });
});
