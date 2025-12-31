let filters = {
    brightness :{
        value : 100,
        min : 0,
        max : 200, 
        unit : '%',
    },
    contrast :{
        value : 100,
        min : 0,
        max : 200, 
        unit : '%',
    },
    saturation :{
        value : 100,
        min : 0,
        max : 200, 
        unit : '%',
    },
    hueRotation :{
        value : 0,
        min : 0,
        max : 360,
        unit : 'deg',
    },
    blur :{
        value : 0,
        min : 0,
        max : 20, 
        unit : 'px',
    },
    grayscale :{
        value : 0,
        min : 0,
        max : 100, 
        unit : '%',
    },
    sepia :{
        value : 0,
        min : 0,
        max : 100, 
        unit : '%',
    },
    opacity :{
        value : 100,
        min : 0,
        max : 100,
        unit : '%', 
    },
    invert :{
        value : 0,
        min : 0,
        max : 100, 
        unit : '%',
    },
};

const imageCanvas = document.querySelector("#image-canvas");  
const canvasCtx = imageCanvas.getContext("2d");
const imgInput = document.querySelector("#image-input");
let image = null; // Removed: let file = null;
const resetbtn = document.querySelector("#reset-btn");
const filtersContainer = document.querySelector(".filters"); 
const presetsContainer = document.querySelector(".presets");

function createFilterElement(name, unit = "%", value, min, max) {
    const filterElement = document.createElement("div"); 
    filterElement.className = "filter"; 
    
    const input = document.createElement("input");
    input.type = "range";
    input.min = min;
    input.max = max;
    input.value = value;
    input.id = name;

    const p = document.createElement("p");
    p.innerText = name;

    filterElement.appendChild(p); 
    filterElement.appendChild(input);
    
    // Add event listener for the input
    input.addEventListener("input", (event) => {
        filters[name].value = input.value;
        // console.log(name, filters[name]);
        applyFilters();
    });
    
    return filterElement; 
}

Object.keys(filters).forEach((filterName) => {
    const filterElement = createFilterElement(filterName, filters[filterName].unit, filters[filterName].value, filters[filterName].min, filters[filterName].max);
    
    filtersContainer.appendChild(filterElement);
});

imgInput.addEventListener("change",(e)=>{
   const file = e.target.files[0];
   
   if (!file) return;
   
   const imagePlaceholder = document.querySelector(".placeholder");
   imagePlaceholder.style.display = "none";
   
   const canvas = document.querySelector("#image-canvas");
   canvas.style.display = "block"; // Show canvas

   image = new Image();
   image.src = URL.createObjectURL(file);

   image.onload = function() {
    imageCanvas.width = image.width;
    imageCanvas.height = image.height;
    canvasCtx.drawImage(image, 0, 0); // Draw first without filters
    applyFilters(); // Then apply filters
   }
});

function applyFilters() {
    if (!image) return; // Add check to prevent error
    
    canvasCtx.clearRect(0, 0, imageCanvas.width, imageCanvas.height);
    
    const opacityValue = filters.opacity.value / 100;
    
    canvasCtx.filter =  
    `brightness(${filters.brightness.value}${filters.brightness.unit}) `
    + `contrast(${filters.contrast.value}${filters.contrast.unit}) `
    + `saturate(${filters.saturation.value}${filters.saturation.unit}) `
    + `hue-rotate(${filters.hueRotation.value}${filters.hueRotation.unit}) `
    + `blur(${filters.blur.value}${filters.blur.unit}) `
    + `grayscale(${filters.grayscale.value}${filters.grayscale.unit}) `
    + `sepia(${filters.sepia.value}${filters.sepia.unit}) `
    + `opacity(${opacityValue}) `
    + `invert(${filters.invert.value}${filters.invert.unit})`;
    
    canvasCtx.drawImage(image, 0, 0);
}

// Fix reset button - update both filters object AND UI sliders
resetbtn.addEventListener("click", () => {
    // Reset filter values
    Object.keys(filters).forEach(filterName => {
        if (filterName === 'brightness' || filterName === 'contrast' || filterName === 'saturation' || filterName === 'opacity') {
            filters[filterName].value = 100;
        } else if (filterName === 'hueRotation') {
            filters[filterName].value = 0;
        } else {
            filters[filterName].value = 0;
        }
        
        // Update the slider UI
        const slider = document.getElementById(filterName);
        if (slider) {
            slider.value = filters[filterName].value;
        }
    });
    
    applyFilters();
});

// Add download button functionality
const downloadBtn = document.querySelector("#download-btn");
downloadBtn.addEventListener("click", () => {
    if (!image) {
        alert("Please select an image first!");
        return;
    }
    
    const link = document.createElement("a");
    link.download = "edited-image.png";
    link.href = imageCanvas.toDataURL();
    link.click();
});

const presets = {
    normal: {
        brightness: 100,
        contrast: 100,
        saturation: 100,
        hueRotation: 0,
        blur: 0,
        grayscale: 0,
        sepia: 0,
        opacity: 100,
        invert: 0
    },
    vintage: {
        brightness: 110,
        contrast: 90,
        saturation: 80,
        hueRotation: 10,
        blur: 0,
        grayscale: 0,
        sepia: 40,
        opacity: 100,
        invert: 0
    },
    cold: {
        brightness: 105,
        contrast: 110,
        saturation: 120,
        hueRotation: 180,
        blur: 0,
        grayscale: 0,
        sepia: 0,
        opacity: 100,
        invert: 0
    },
    warm: {
        brightness: 110,
        contrast: 105,
        saturation: 115,
        hueRotation: 20,
        blur: 0,
        grayscale: 0,
        sepia: 20,
        opacity: 100,
        invert: 0
    },
    blackAndWhite: {
        brightness: 100,
        contrast: 120,
        saturation: 0,
        hueRotation: 0,
        blur: 0,
        grayscale: 100,
        sepia: 0,
        opacity: 100,
        invert: 0
    },
    dramatic: {
        brightness: 90,
        contrast: 150,
        saturation: 130,
        hueRotation: 0,
        blur: 0,
        grayscale: 0,
        sepia: 0,
        opacity: 100,
        invert: 0
    },
    dreamy: {
        brightness: 115,
        contrast: 80,
        saturation: 90,
        hueRotation: 30,
        blur: 2,
        grayscale: 0,
        sepia: 0,
        opacity: 100,
        invert: 0
    },
    cinematic: {
        brightness: 95,
        contrast: 130,
        saturation: 110,
        hueRotation: 15,
        blur: 0,
        grayscale: 0,
        sepia: 10,
        opacity: 100,
        invert: 0
    },
    faded: {
        brightness: 120,
        contrast: 70,
        saturation: 60,
        hueRotation: 0,
        blur: 0,
        grayscale: 20,
        sepia: 0,
        opacity: 90,
        invert: 0
    },
    vibrant: {
        brightness: 105,
        contrast: 125,
        saturation: 160,
        hueRotation: 0,
        blur: 0,
        grayscale: 0,
        sepia: 0,
        opacity: 100,
        invert: 0
    }
};

Object.keys(presets).forEach((presetName) => {
    const presetsButton = document.createElement("button");
    presetsButton.classList.add("preset-btn");
    presetsButton.innerText = presetName;
    
    presetsButton.addEventListener("click", () => {
        const preset = presets[presetName];

        Object.keys(preset).forEach((filterName) => {
            filters[filterName].value = preset[filterName]; 
            
            
            const slider = document.getElementById(filterName);
            if (slider) {
                slider.value = preset[filterName];
            }
        });
        
        applyFilters(); 
    });
    
    presetsContainer.appendChild(presetsButton);
});