/* @license
 * Copyright 2021 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the 'License');
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *     http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an 'AS IS' BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

import {AnimationClip, Group} from 'three';
import {FBXLoader} from 'three/examples/jsm/loaders/FBXLoader.js';

const fbxLoader = new FBXLoader();

export class AnimationLoader {
  /**
   * Loads animations from an FBX file.
   *
   * @param {string} url
   * @param {boolean} withCredentials
   * @return {Promise<AnimationClip[]>}
   */
  async load(
      url: string,
      withCredentials = false): Promise<AnimationClip[]> {
    fbxLoader.setWithCredentials(withCredentials);
    const model = await fbxLoader.loadAsync(url) as Group;
    const MIXAMO_PREFIX = 'mixamorig';
    const POSITION_SUFFIX = '.position';
    const MIXAMO_SCALE = 0.01;

    if (model.animations) {
        for (let a = 0; a < model.animations.length; a += 1) {
            const { tracks } = model.animations[a];

            for (let i = 0; i < tracks.length; i += 1) {
                const hasMixamoPrefix = tracks[i].name.includes(MIXAMO_PREFIX);
                if (hasMixamoPrefix) {
                    tracks[i].name = tracks[i].name.replace(MIXAMO_PREFIX, '');
                }
                if (tracks[i].name.includes(POSITION_SUFFIX)) {
                    for (let j = 0; j < tracks[i].values.length; j += 1) {
                        // Scale the bound size down to match the size of the model
                        // eslint-disable-next-line operator-assignment
                        tracks[i].values[j] = tracks[i].values[j] * MIXAMO_SCALE;
                    }
                }
            }
        }
    }

    return model.animations;
  }
}