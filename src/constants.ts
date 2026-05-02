/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Song } from './types';

export const GRID_SIZE = 20;
export const INITIAL_SPEED = 150;
export const MIN_SPEED = 50;

export const SONGS: Song[] = [
  {
    id: '1',
    title: 'Neon Pulse',
    artist: 'Neural Architect',
    coverUrl: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=400&h=400&auto=format&fit=crop',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    duration: '6:12'
  },
  {
    id: '2',
    title: 'Silicon Soul',
    artist: 'Data Stream',
    coverUrl: 'https://images.unsplash.com/photo-1555680202-c86f0e12f086?q=80&w=400&h=400&auto=format&fit=crop',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    duration: '7:05'
  },
  {
    id: '3',
    title: 'Virtual Horizon',
    artist: 'Horizon-01',
    coverUrl: 'https://images.unsplash.com/photo-1614850523296-d8c1af93d400?q=80&w=400&h=400&auto=format&fit=crop',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    duration: '5:45'
  }
];
