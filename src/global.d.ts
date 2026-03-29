// global types

// 百度地图GL版本全局类型声明
/// <reference types="bmapgl" />

import { ThreeElements } from "@react-three/fiber";

declare global {
  namespace React {
    namespace JSX {
      interface IntrinsicElements extends ThreeElements {}
    }
  }
}
