import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';

export const FishType = {

    SMALL: { name: "small", id: 0, base: undefined, pattern: undefined },
    LARGE: { name: "large", id: 1, base: undefined, pattern: undefined },
};

FishType.entries = [
    FishType.SMALL,
    FishType.LARGE
];

Object.freeze(FishType);

function toColor(color) {
    let threeColor = new THREE.Color();
    threeColor.setHex(color, THREE.SRGBColorSpace);
    
    return threeColor;
}

export const FishColor = {

    WHITE: { name: "White", id: 0, color: toColor(16383998) },
	ORANGE: {name: "Orange", id: 1, color: toColor(16351261) },
	MAGENTA: {name: "Magenta", id: 2, color: toColor(13061821) },
	LIGHT_BLUE: {name: "Light Blue", id: 3, color: toColor(3847130) },
	YELLOW: {name: "Yellow", id: 4, color: toColor(16701501) },
	LIME: {name: "Lime", id: 5, color: toColor(8439583) },
	PINK: {name: "Pink", id: 6, color: toColor(15961002) },
	GRAY: {name: "Gray", id: 7, color: toColor(4673362) },
	LIGHT_GRAY: {name: "Light Gray", id: 8, color: toColor(10329495) },
	CYAN: {name: "Cyan", id: 9, color: toColor(1481884) },
	PURPLE: {name: "Purple", id: 10, color: toColor(8991416) },
	BLUE: {name: "Blue", id: 11, color: toColor(3949738) },
	BROWN: {name: "Brown", id: 12, color: toColor(8606770) },
	GREEN: {name: "Green", id: 13, color: toColor(6192150) },
	RED: {name: "Red", id: 14, color: toColor(11546150) },
	BLACK: {name: "Black", id: 15, color: toColor(1908001) },
};

FishColor.entries = [
    FishColor.WHITE,
    FishColor.ORANGE,
    FishColor.MAGENTA,
    FishColor.LIGHT_BLUE,
    FishColor.YELLOW,
    FishColor.LIGHT_BLUE,
    FishColor.PINK,
    FishColor.GRAY,
    FishColor.LIGHT_GRAY,
    FishColor.CYAN,
    FishColor.PURPLE,
    FishColor.BLUE,
    FishColor.BROWN,
    FishColor.GREEN,
    FishColor.RED,
    FishColor.BLACK,
];

Object.freeze(FishColor);

export const FishPattern = {

    ZERO: { id: 0, textures: new Map() },
    ONE: { id: 1, textures: new Map() },
    TWO: { id: 2, textures: new Map() },
    THREE: { id: 3, textures: new Map() },
    FOUR: { id: 4, textures: new Map() },
    FIVE: { id: 5, textures: new Map() },
};

FishPattern.entries = [
    FishPattern.ZERO,
    FishPattern.ONE,
    FishPattern.TWO,
    FishPattern.THREE,
    FishPattern.FOUR,
    FishPattern.FIVE,
];

Object.freeze(FishPattern);

export const FishVariant = {
    KOB: { name: "Kob", type: FishType.SMALL, pattern: FishPattern.ZERO },
    SUNSTREAK: { name: "Sunstreak", type: FishType.SMALL, pattern: FishPattern.ONE },
    SNOOPER: { name: "Snooper", type: FishType.SMALL, pattern: FishPattern.TWO },
    DASHER: { name: "Dasher", type: FishType.SMALL, pattern: FishPattern.THREE },
    BRINELY: { name: "Brinely", type: FishType.SMALL, pattern: FishPattern.FOUR },
    SPOTTY: { name: "Spotty", type: FishType.SMALL, pattern: FishPattern.FIVE },

    FLOPPER: { name: "Flopper", type: FishType.LARGE, pattern: FishPattern.ZERO },
    STRIPEY: { name: "Stripey", type: FishType.LARGE, pattern: FishPattern.ONE },
    GLITTER: { name: "Glitter", type: FishType.LARGE, pattern: FishPattern.TWO },
    BLOCKFISH: { name: "Blockfish", type: FishType.LARGE, pattern: FishPattern.THREE },
    BETTY: { name: "Betty", type: FishType.LARGE, pattern: FishPattern.FOUR },
    CLAYFISH: { name: "Clayfish", type: FishType.LARGE, pattern: FishPattern.FIVE },
};

FishVariant.entries = [
    FishVariant.KOB,
    FishVariant.SUNSTREAK,
    FishVariant.SNOOPER,
    FishVariant.DASHER,
    FishVariant.BRINELY,
    FishVariant.SPOTTY,

    FishVariant.FLOPPER,
    FishVariant.STRIPEY,
    FishVariant.GLITTER,
    FishVariant.BLOCKFISH,
    FishVariant.BETTY,
    FishVariant.CLAYFISH,
];

Object.freeze(FishVariant);

var fishVariant = FishVariant.SNOOPER;
var baseColor = FishColor.BLACK;
var patternColor = FishColor.RED;

const fishViewerDiv = document.getElementById("fish-viewer");
const fishSpawnCommand = document.getElementById("command");

const fishVariantsSelect = document.getElementById("variants");
const baseColorSelect = document.getElementById("base-colors");
const patternColorSelect = document.getElementById("pattern-colors");

const resetButton = document.getElementById("reset");
resetButton.addEventListener("click", () => {
    console.log("hi");
    controls.reset();
});

fishVariantsSelect.addEventListener("change", () => {
    let selected = fishVariantsSelect.value;
    let variant = FishVariant.KOB;

    FishVariant.entries.forEach((it) => {
        if(it.name == selected) {
            variant = it;
        }
    });

    setFishVariant(variant);
});

baseColorSelect.addEventListener("change", () => {
    let selected = baseColorSelect.value;
    let color = FishColor.WHITE;

    FishColor.entries.forEach((it) => {
        if(it.name == selected) {
            color = it;
        }
    });

    setFishBaseColor(color);
});

patternColorSelect.addEventListener("change", () => {
    let selected = patternColorSelect.value;
    let color = FishColor.WHITE;

    FishColor.entries.forEach((it) => {
        if(it.name == selected) {
            color = it;
        }
    });

    setFishPatternColor(color);
});

function addAllElements(select, list, selected) {
    list.forEach((it) => {
        let option = document.createElement("option");
        option.innerHTML = it.name;
        option.value = it.name;

        if(it.name == selected) {
            option.selected = "selected";
        }

        select.appendChild(option);
    });
}

addAllElements(fishVariantsSelect, FishVariant.entries, fishVariant.name);

addAllElements(baseColorSelect, FishColor.entries, baseColor.name);
addAllElements(patternColorSelect, FishColor.entries, patternColor.name);

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, 1, 0.04, 1000);

THREE.ColorManagement.enabled = true;

const renderer = new THREE.WebGLRenderer({
   antialias: false,
   alpha: true,
});

renderer.outputColorSpace = THREE.SRGBColorSpace;

const fishViewerResize = new ResizeObserver(() => {
    let size = fishViewerDiv.getBoundingClientRect();
    let width = size.width;
    let height = size.height;

    renderer.setSize(width, height);

    let aspect = width/height;
    camera.aspect = aspect;
    camera.updateProjectionMatrix();
});

fishViewerResize.observe(fishViewerDiv);

const light = new THREE.AmbientLight(0xFFFFFFFF, 3);
scene.add(light);

fishViewerDiv.appendChild(renderer.domElement);

const controls = new OrbitControls(camera, fishViewerDiv);
controls.target.set(0, 0.1, 0);
controls.scale = 2;

camera.position.set(0, 0.2, 1);
camera.lookAt(new THREE.Vector3(3, 0, 0));
controls._rotateLeft(Math.PI/2);
controls.update();

controls.saveState();

const modelLoader = new GLTFLoader();
const textureLoader = new THREE.ImageBitmapLoader();

function loadError(error) {
    console.error(error);
}

var loadedModelCount = 0;
var loadedPatternCount = 0;

function onLoad(fishModel) {
    fishModel.scene.visible = false;
    scene.add(fishModel.scene);

    loadedModelCount++;
    checkLoadFinished();
}

function checkLoadFinished() {
    if(loadedModelCount != 4 || loadedPatternCount != 12) {
        return;
    }

    FishType.entries.forEach((type) => {
        type.base.renderOrder = 1;
        type.pattern.renderOrder = 2;
    });

    FishType.entries.forEach((type) => {
        type.pattern.parent = type.base;
    });

    setFishVariant(fishVariant);
}

FishType.entries.forEach((type) => {
    modelLoader.load(`assets/models/${type.id}/base.gltf`, (model) => { type.base = model.scene; onLoad(model); }, undefined, loadError);
    modelLoader.load(`assets/models/${type.id}/pattern.gltf`, (model) => { type.pattern = model.scene; onLoad(model); }, undefined, loadError);
});

FishPattern.entries.forEach((pattern) => {
    FishType.entries.forEach((type) => {
        textureLoader.load(`assets/textures/${type.id}/pattern_${pattern.id}.png`, (image) => {
            let texture = new THREE.CanvasTexture(image);

            texture.name = `tropical_fish_pattern_${type.id}`;
            texture.userData.mimetype = "image/png";
            texture.colorSpace = THREE.SRGBColorSpace;
            texture.encoding = THREE.sRGBEncoding;
            texture.magFilter = 1003;

            pattern.textures.set(type, texture);
            loadedPatternCount++;
            checkLoadFinished();

            console.log(`loaded ${type.id} ${pattern.id}`);

        }, undefined, loadError);
    });
});

function setFishVariant(newFishVariant) {
    fishVariant.type.base.visible = false;
    fishVariant.type.pattern.visible = false;

    fishVariant = newFishVariant;

    fishVariant.type.base.visible = true;
    fishVariant.type.pattern.visible = true;
    
    let texture = fishVariant.pattern.textures.get(fishVariant.type);

    applyToAllChild(fishVariant.type.pattern, (element) => {
        if(element.material == null) {
            return;
        }

        element.material.map = texture;
    });

    setFishBaseColor(baseColor);
    setFishPatternColor(patternColor);
}

function setFishBaseColor(newBaseColor) {
    baseColor = newBaseColor;

    setColorToAll(fishVariant.type.base, baseColor.color);
    onFishChange();
}

function setFishPatternColor(newPatternColor) {
    patternColor = newPatternColor;

    setColorToAll(fishVariant.type.pattern, patternColor.color);
    onFishChange();
}

function setColorToAll(children, color) {
    applyToAllChild(children, (element) => {
        if(element.material == undefined) {
            return;
        }

        element.material.color = color;
    });
}

function applyToAllChild(element, childFunction) {
    if(element.children == undefined || element.children == null || element.children.length <= 0) {
        childFunction(element);
        return;
    }

    element.children.forEach((child) => {
        applyToAllChild(child, childFunction);
    });
}

function onFishChange() {
    let typeId = fishVariant.type.id;
    let patternId = fishVariant.pattern.id << 8;
    let baseColorId = (baseColor.id & 0xFF) << 16;
    let patternColorId = (patternColor.id & 0xFF) << 24;

    let variantId = ((typeId | patternId) & 65535) | baseColorId | patternColorId;

    fishSpawnCommand.value = getFishSummonCommand(variantId);
}

function getFishSummonCommand(variantId) {
    return `/summon minecraft:tropical_fish ~ ~ ~ {Variant:${variantId}}`;
}

function animate() {
    renderer.render(scene, camera);
}

renderer.setAnimationLoop(animate);