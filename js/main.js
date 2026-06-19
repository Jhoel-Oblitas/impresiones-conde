document.addEventListener('DOMContentLoaded', () => {
    const quoteForm = document.getElementById('quote-form');
    const submitBtn = document.getElementById('submitBtn');
    const statusIndicator = document.getElementById('statusIndicator');
    const successAlert = document.getElementById('successAlert');
    const successMessage = document.getElementById('successMessage');
    const fileUpload = document.getElementById('fileUpload');
    const fileNameDisplay = document.getElementById('fileNameDisplay');

    // Display selected file name
    fileUpload.addEventListener('change', (e) => {
        if (e.target.files.length > 0) {
            fileNameDisplay.textContent = e.target.files[0].name;
            fileNameDisplay.classList.remove('hidden');
        } else {
            fileNameDisplay.classList.add('hidden');
            fileNameDisplay.textContent = '';
        }
    });

    quoteForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        // 1. UI State: Processing
        submitBtn.disabled = true;
        submitBtn.classList.add('opacity-75', 'cursor-not-allowed');
        
        // Hide previous success alert if any
        successAlert.classList.add('hidden');
        
        // Show processing indicator
        statusIndicator.classList.remove('hidden');
        statusIndicator.classList.add('flex');

        // Simulate async network request to the central server (FastAPI/Backend processing)
        // Satisfies RNF-01: Low latency simulated response
        await new Promise(resolve => setTimeout(resolve, 1500));

        // 2. UI State: Ready
        statusIndicator.classList.remove('flex');
        statusIndicator.classList.add('hidden');

        // Generate simulated response data
        const estimatedCost = Math.floor(Math.random() * 50) + 15; // Random cost above 15 Bs
        const orderId = Math.floor(Math.random() * 900) + 100; // Random ID e.g., #102

        successMessage.innerHTML = `
            <p>Orden <strong>#${orderId}</strong> generada exitosamente en formato DRAFT.</p>
            <p class="mt-1">Cotización estimada: <strong>${estimatedCost} Bs.</strong></p>
            <p class="mt-2 font-semibold">Proceda a la caja física de la sucursal.</p>
        `;

        // Show success alert
        successAlert.classList.remove('hidden');

        // Reset form button state
        submitBtn.disabled = false;
        submitBtn.classList.remove('opacity-75', 'cursor-not-allowed');
        
        // Reset form (Optional: uncomment to clear inputs after successful submission)
        // quoteForm.reset();
        // fileNameDisplay.classList.add('hidden');
    });
});
