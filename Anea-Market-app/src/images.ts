import { ImageSourcePropType } from 'react-native';

// Figma-дан экспортталатын фотолар.
// Figma-да суретті таңдап, Export → PNG 3x арқылы assets/images/ ішіне сақтаңыз,
// содан кейін null орнына require(...) жазыңыз, мысалы:
//   onboarding: require('../assets/images/onboarding.png'),
// null болса, экранда уақытша алмастырғыш көрінеді.
export const IMAGES: {
  onboarding: ImageSourcePropType | null; // Onboarding: пакет ұстаған жігіт (толық экран)
  signInHero: ImageSourcePropType | null; // Sign In: жоғарыдағы азық-түлік суреті
} = {
  onboarding: require('../assets/images/onboarding.jpg'),
  signInHero: require('../assets/images/signin-hero.jpg'),
};
