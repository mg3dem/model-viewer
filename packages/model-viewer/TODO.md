To complete the feature for loading animations from external `.fbx` files, you need to manually add the `FBXLoader.js` library to the project.

**Action Required:**

1.  Download or locate the `FBXLoader.js` file from the official Three.js examples (usually found in `examples/jsm/loaders/FBXLoader.js`).
2.  Place the `FBXLoader.js` file into the `src/three-components/` directory within this package.

Once that file is in place, the new `animation-src` attribute will function as intended.
