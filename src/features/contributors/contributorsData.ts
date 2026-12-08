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
    workStatus: 'open',
    skills: ['HTML/CSS', 'TypeScript', 'JavaScript', 'React'],
  },
  {
    id: 'mahsa',
    name: 'Mahsa Mosavi',
    role: '@DevLogs',
    image: mahsaImage,
    tone: 'blue',
    workStatus: 'open',
    skills: ['HTML/CSS', 'TypeScript', 'JavaScript', 'React'],
  },
  {
    id: 'eleena',
    name: 'Eleena Hozhabri',
    role: '@Design & Integration',
    image: eleenaImage,
    tone: 'red',
    workStatus: 'closed',
    skills: ['HTML/CSS', 'TypeScript', 'JavaScript', 'React'],
  },
  {
    id: 'sara',
    name: 'Sara MoradKhani',
    role: '@Contributors',
    image: saraImage,
    tone: 'muted',
    workStatus: 'open',
    skills: ['HTML/CSS', 'TypeScript', 'JavaScript', 'React'],
  },
];
