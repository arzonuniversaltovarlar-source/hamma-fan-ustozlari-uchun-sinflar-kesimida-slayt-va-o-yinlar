import chemLabImg from './images/chem_lab_reaction_1797159716942.jpg';
import geoSolidsImg from './images/geo_3d_solids_studio_1797159716966.jpg';
import mmAppleImg from './images/mm_apple_single_1797695390120.jpg';
import mmBananaImg from './images/mm_banana_single_1797695388704.jpg';
import mmBicycleImg from './images/mm_bicycle_real_1797695389540.jpg';
import mmStrawberryImg from './images/mm_strawberry_single_1797695389901.jpg';
import photoAnimalsGridImg from './images/photo_animals_grid_1797694360710.jpg';
import photoButterflyImg from './images/photo_butterfly_real_1797694360360.jpg';
import photoFlowerImg from './images/photo_flower_real_1797694359709.jpg';
import photoNatureGridImg from './images/photo_nature_grid_1797694361266.jpg';
import photoObjectsGridImg from './images/photo_objects_grid_1797694362406.jpg';
import photoRedCarImg from './images/photo_red_car_real_1797694361119.jpg';
import qalamPencilImg from './images/qalam_pencil_real_1797695778130.jpg';
import realBalloonsImg from './images/real_balloons_sky_1797692411824.jpg';
import realFruitsImg from './images/real_fresh_fruits_1797692412829.jpg';
import realHouseImg from './images/real_modern_house_1797692413779.jpg';
import realPizzaImg from './images/real_pizza_overhead_1797692410638.jpg';
import realSchoolSuppliesImg from './images/real_school_supplies_1797692414747.jpg';
import realTugOfWarImg from './images/real_tug_of_war_1797692413176.jpg';

const optionalImageModules = import.meta.glob('./images/*.jpg', {
  eager: true,
  import: 'default',
}) as Record<string, string>;

const mmOrangeImg =
  optionalImageModules['./images/mm_orange_single_1797695390736.jpg'] ?? realFruitsImg;
const mmSoccerBallImg =
  optionalImageModules['./images/mm_soccer_ball_1797695390227.jpg'] ?? realBalloonsImg;

export const MEDIA_ASSETS = {
  chemLab: chemLabImg,
  geoSolids: geoSolidsImg,
  realPizza: realPizzaImg,
  realTugOfWar: realTugOfWarImg,
  realBalloons: realBalloonsImg,
  realHouse: realHouseImg,
  realFruits: realFruitsImg,
  realSchoolSupplies: realSchoolSuppliesImg,
  photoButterfly: photoButterflyImg,
  photoFlower: photoFlowerImg,
  photoRedCar: photoRedCarImg,
  photoAnimalsGrid: photoAnimalsGridImg,
  photoNatureGrid: photoNatureGridImg,
  photoObjectsGrid: photoObjectsGridImg,
  mmApple: mmAppleImg,
  mmBanana: mmBananaImg,
  mmOrange: mmOrangeImg,
  mmStrawberry: mmStrawberryImg,
  mmSoccerBall: mmSoccerBallImg,
  mmBicycle: mmBicycleImg,
  qalamPencil: qalamPencilImg,
} as const;
