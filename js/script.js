// الوظائف المشتركة
function validateInput(value, errorMessage) {
    if (value === "" || isNaN(value) || value <= 0) {
        alert(errorMessage || "الرجاء إدخال قيمة صحيحة وموجبة");
        return false;
    }
    return true;
}

function clearResults() {
    const resultContainer = document.getElementById('result-container');
    if (resultContainer) {
        resultContainer.style.display = 'none';
    }
}

function showResults(results) {
    const resultContainer = document.getElementById('result-container');
    const resultList = document.getElementById('result-list');
    
    if (resultContainer && resultList) {
        resultList.innerHTML = '';
        
        for (const [key, value] of Object.entries(results)) {
            const resultItem = document.createElement('div');
            resultItem.className = 'result-item';
            resultItem.innerHTML = `<strong>${key}:</strong> ${value}`;
            resultList.appendChild(resultItem);
        }
        
        resultContainer.style.display = 'block';
    }
}

// وظائف حساب المربع
function calculateSquare() {
    clearResults();
    
    const side = parseFloat(document.getElementById('square-side').value);
    const unit = document.getElementById('square-unit').value;
    
    if (!validateInput(side, "الرجاء إدخال طول ضلع المربع بشكل صحيح")) {
        return;
    }
    
    const area = side * side;
    const perimeter = 4 * side;
    
    const results = {
        [`المساحة (${unit}²)`]: area.toFixed(2),
        [`المحيط (${unit})`]: perimeter.toFixed(2)
        
    };
    
    showResults(results);
}

// وظائف حساب المستطيل
function calculateRectangle() {
    clearResults();
    
    const length = parseFloat(document.getElementById('rectangle-length').value);
    const width = parseFloat(document.getElementById('rectangle-width').value);
    const unit = document.getElementById('rectangle-unit').value;
    
    if (!validateInput(length, "الرجاء إدخال طول المستطيل بشكل صحيح") || 
        !validateInput(width, "الرجاء إدخال عرض المستطيل بشكل صحيح")) {
        return;
    }
    
    const area = length * width;
    const perimeter = 2 * (length + width);
    
    const results = {
        [`المساحة (${unit}²)`]: area.toFixed(2),
        [`المحيط (${unit})`]: perimeter.toFixed(2)
    };
    
    showResults(results);
}

// وظائف حساب المثلث
function calculateTriangle() {
    clearResults();
    
    const side1 = parseFloat(document.getElementById('triangle-side1').value);
    const side2 = parseFloat(document.getElementById('triangle-side2').value);
    const side3 = parseFloat(document.getElementById('triangle-side3').value);
    const unit = document.getElementById('triangle-unit').value;
    
    if (!validateInput(side1, "الرجاء إدخال الضلع الأول بشكل صحيح") || 
        !validateInput(side2, "الرجاء إدخال الضلع الثاني بشكل صحيح") || 
        !validateInput(side3, "الرجاء إدخال الضلع الثالث بشكل صحيح")) {
        return;
    }
    
    // التحقق من صحة المثلث (مجموع أي ضلعين يجب أن يكون أكبر من الضلع الثالث)
    if (side1 + side2 <= side3 || side1 + side3 <= side2 || side2 + side3 <= side1) {
        alert("القيم المدخلة لا تشكل مثلثًا صحيحًا. مجموع أي ضلعين يجب أن يكون أكبر من الضلع الثالث.");
        return;
    }
    
    const perimeter = side1 + side2 + side3;
    // حساب المساحة باستخدام صيغة هيرون
    const s = perimeter / 2;
    const area = Math.sqrt(s * (s - side1) * (s - side2) * (s - side3));
    
    const results = {
        [`المساحة (${unit}²)`]: area.toFixed(2),
        [`المحيط (${unit})`]: perimeter.toFixed(2)
    };
    
    showResults(results);
}

// وظائف حساب الدائرة
function calculateCircle() {
    clearResults();
    
    const radius = parseFloat(document.getElementById('circle-radius').value);
    const unit = document.getElementById('circle-unit').value;
    
    if (!validateInput(radius, "الرجاء إدخال نصف قطر الدائرة بشكل صحيح")) {
        return;
    }
    
    const pi = Math.PI;
    const area = pi * radius * radius;
    const circumference = 2 * pi * radius;
    
    const results = {
        [`المساحة (${unit}²)`]: area.toFixed(2),
        [`المحيط (${unit})`]: circumference.toFixed(2)
    };
    
    showResults(results);
}

// وظائف حساب المكعب
function calculateCube() {
    clearResults();
    
    const side = parseFloat(document.getElementById('cube-side').value);
    const unit = document.getElementById('cube-unit').value;
    
    if (!validateInput(side, "الرجاء إدخال طول ضلع المكعب بشكل صحيح")) {
        return;
    }
    
    const surfaceArea = 6 * side * side;
    const volume = side * side * side;
    
    const results = {
        [`المساحة السطحية (${unit}²)`]: surfaceArea.toFixed(2),
        [`الحجم (${unit}³)`]: volume.toFixed(2)
        
    };
    
    showResults(results);
}

// إضافة مستمعي الأحداث عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', function() {
    // التعامل مع القائمة المنسدلة في الشاشات الصغيرة
    const dropdowns = document.querySelectorAll('.dropdown');
    
    dropdowns.forEach(dropdown => {
        dropdown.addEventListener('click', function(e) {
            if (window.innerWidth <= 768) {
                e.preventDefault();
                this.classList.toggle('active');
            }
        });
    });
    
    // إضافة مستمعي الأحداث لأزرار الحساب
    const calculateSquareBtn = document.getElementById('calculate-square');
    const calculateRectangleBtn = document.getElementById('calculate-rectangle');
    const calculateTriangleBtn = document.getElementById('calculate-triangle');
    const calculateCircleBtn = document.getElementById('calculate-circle');
    const calculateCubeBtn = document.getElementById('calculate-cube');
    
    if (calculateSquareBtn) {
        calculateSquareBtn.addEventListener('click', calculateSquare);
    }
    
    if (calculateRectangleBtn) {
        calculateRectangleBtn.addEventListener('click', calculateRectangle);
    }
    
    if (calculateTriangleBtn) {
        calculateTriangleBtn.addEventListener('click', calculateTriangle);
    }
    
    if (calculateCircleBtn) {
        calculateCircleBtn.addEventListener('click', calculateCircle);
    }
    
    if (calculateCubeBtn) {
        calculateCubeBtn.addEventListener('click', calculateCube);
    }
    
    // إضافة مستمعي الأحداث لأزرار إعادة التعيين
    const resetBtns = document.querySelectorAll('.reset-btn');
    
    resetBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const form = this.closest('form');
            if (form) {
                form.reset();
                clearResults();
            }
        });
    });
});
