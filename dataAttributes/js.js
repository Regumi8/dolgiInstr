// 1
const colorList = document.getElementById('colorList')

colorList.addEventListener('click', function(event) {
    const target = event.target
    
    if (target.tagName === 'LI') {
        const color = target.getAttribute('data-color')
        target.style.color = color
    }
})

// 2
const categorySelect = document.getElementById('categorySelect')
const productsContainer = document.getElementById('productsContainer')
const products = document.querySelectorAll('.product')

categorySelect.addEventListener('change', function() {
    const selectedCategory = this.value
    
    products.forEach(function(product) {
        const productCategory = product.getAttribute('data-category')
        
        if (selectedCategory === 'all' || productCategory === selectedCategory) {
            product.style.display = 'block'
        } else {
            product.style.display = 'none'
        }
    })
})

// 3
const itemsContainer = document.getElementById('itemsContainer')

itemsContainer.addEventListener('click', function(event) {
    const target = event.target
    
    if (target.tagName === 'BUTTON') {
        const details = target.getAttribute('data-details')
        
        let detailsDiv = target.nextElementSibling
        
        if (detailsDiv && detailsDiv.classList && detailsDiv.classList.contains('details')) {
            detailsDiv.remove()
        } else {
            const newDetailsDiv = document.createElement('div')
            newDetailsDiv.className = 'details'
            newDetailsDiv.textContent = details
            newDetailsDiv.style.marginTop = '5px'
            newDetailsDiv.style.padding = '5px'
            newDetailsDiv.style.backgroundColor = '#f0f0f0'
            newDetailsDiv.style.borderRadius = '3px'
            
            target.insertAdjacentElement('afterend', newDetailsDiv)
        }
    }
})