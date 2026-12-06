import type { Contributor } from './types/Contributor';
import yasamanImage from '../../assets/images/Yasaman.webp';
import mahsaImage from '../../assets/images/Mahsa.webp';
import eleenaImage from '../../assets/images/Elina.webp';
import saraImage from '../../assets/images/Sara.webp';

export const contributors: Contributor[] = [
  {
    id: 'yasaman',
    name: 'Yasaman Nasiri',
    role: '@Projects',
    image: yasamanImage,
    tone: 'teal',
    skills: ['HTML/CSS', 'TypeScript', 'JavaScript', 'React'],
  },
  {
    id: 'mahsa',
    name: 'Mahsa Mosavi',
    role: '@DevLogs',
    image: mahsaImage,
    tone: 'blue',
    skills: ['HTML/CSS', 'TypeScript', 'JavaScript', 'React'],
  },
  {
    id: 'eleena',
    name: 'Eleena Hozhabri',
    role: '@Design & Integration',
    image: eleenaImage,
    tone: 'red',
    skills: ['HTML/CSS', 'TypeScript', 'JavaScript', 'React'],
  },
  {
    id: 'sara',
    name: 'Sara MoradKhani',
    role: '@Contributors',
    image: saraImage,
    tone: 'muted',
    skills: ['HTML/CSS', 'TypeScript', 'JavaScript', 'React'],
  },
];
