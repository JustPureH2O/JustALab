class DigitInputGroup extends HTMLElement {
    static get observedAttributes() {
        // allow: number, character, all
        return ['quantity', 'limit', 'allow', 'annotation'];
    }

    constructor() {
        super();

        this._quantity = 1;
        this._limit = 1;
        this._allow = 'number';
        this._annotation = false;
        this._inputs = [];
        this._shadow = this.attachShadow({ mode: 'open' });

        this._handleInput = this._handleInput.bind(this);
        this._handleKeyDown = this._handleKeyDown.bind(this);
        this._handlePaste = this._handlePaste.bind(this);
        this._handleFocus = this._handleFocus.bind(this);
    }

    get quantity() {
        return this._quantity;
    }

    set quantity(value) {
        value = parseInt(value);
        if (!isNaN(value) && value >= 1) {
            this.setAttribute('quantity', value);
        }
    }

    get limit() {
        return this._limit;
    }

    set limit(value) {
        value = parseInt(value);
        if (!isNaN(value) && value >= 1) {
            this.setAttribute('limit', value);
        }
    }

    get allow() {
        return this._allow;
    }

    set allow(value) {
        switch (value) {
            case 'all':
                this.setAttribute('allow', 'all');
                break;
            case 'character':
                this.setAttribute('allow', 'character');
                break;
            default:
            case 'number':
                this.setAttribute('allow', 'number');
                break;
        }
    }

    get annotation() {
        return this._annotation;
    }

    set annotation(value) {
        if (value !== this._annotation) {
            this.setAttribute('annotation', value);
        }
    }

    _cssBuild() {
        const style = document.createElement('style');
        style.textContent = `
                :host {
                    display: block;
                    width: 100%;
                    font-family: system-ui, -apple-system, 'Segoe UI', 'SF Pro Text', monospace;
                }
                .verification-container {
                    display: flex;
                    flex-wrap: wrap;
                    justify-content: center;
                    gap: 12px;
                    margin: 8px 0;
                    padding: 4px 0;
                    overflow: auto;
                }
                .otp-digit {
                    width: 58px;
                    height: 64px;
                    text-align: center;
                    font-size: 28px;
                    font-weight: 550;
                    font-family: 'SF Mono', 'JetBrains Mono', 'Fira Code', monospace;
                    background-color: #ffffff;
                    border: 1.5px solid #d0d7de;
                    border-radius: 16px;
                    color: #1f2328;
                    transition: all 0.18s ease;
                    box-shadow: 0 1px 2px rgba(0,0,0,0.02);
                    outline: none;
                    caret-color: #0969da;
                }
                .otp-digit:focus {
                    border-color: #0969da;
                    box-shadow: 0 0 0 3px rgba(9,105,218,0.25);
                    background-color: #fefefe;
                    transform: scale(1.01);
                }
                .otp-digit.single-char {
                    letter-spacing: 0;
                }
                /* 针对不同设备 */
                @media (max-width: 560px) {
                    .verification-container {
                        gap: 8px;
                    }
                    .otp-digit {
                        width: 48px;
                        height: 54px;
                        font-size: 24px;
                        border-radius: 14px;
                    }
                }
                @media (max-width: 440px) {
                    .verification-container {
                        gap: 6px;
                    }
                    .otp-digit {
                        width: 42px;
                        height: 48px;
                        font-size: 22px;
                    }
                }
                /* 禁用样式不会出现，但保证输入框干净 */
                .otp-digit::-webkit-outer-spin-button,
                .otp-digit::-webkit-inner-spin-button {
                    -webkit-appearance: none;
                    margin: 0;
                }
                .otp-digit[type="number"] {
                    -moz-appearance: textfield;
                }
                .digit-with-annotation {
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                }
            `;

        const container = document.createElement('div');
        container.className = 'verification-container';
        this._shadow.innerHTML = '';
        this._shadow.appendChild(style);
        this._shadow.appendChild(container);
    }

    _redraw() {
        const container = this._shadow.querySelector('.verification-container');
        if (container) {
            container.innerHTML = '';
        } else {
            this._cssBuild();
        }
        const wrapper = this._shadow.querySelector('.verification-container');
        wrapper.innerHTML = '';
        this._inputs = [];

        for (let i = 0; i < this._quantity; i++) {
            const input = document.createElement('input');
            input.type = 'text';
            input.maxLength = this._limit;
            input.autocomplete = 'off';
            if (this._allow === 'number') {
                input.inputMode = 'numeric';
                input.pattern = '\\d*';
            } else {
                input.inputMode = 'text';
                if (this._allow === 'character') {
                    input.pattern = '\\D*';
                }
            }
            input.classList.add('otp-digit');
            if (this._limit === 1) {
                input.classList.add('single-char');
            }
            input.setAttribute('data-idx', String(i));
            input.addEventListener('input', this._handleInput);
            input.addEventListener('keydown', this._handleKeyDown);
            input.addEventListener('paste', this._handlePaste);
            input.addEventListener('focus', this._handleFocus);

            if (this._annotation) {
                const indexBar = document.createElement('div');
                const annotation = document.createElement('span');
                annotation.innerText = String(i + 1);
                indexBar.className = 'digit-with-annotation';
                indexBar.appendChild(annotation);
                indexBar.appendChild(input);
                wrapper.appendChild(indexBar);
            } else {
                wrapper.appendChild(input);
            }
            this._inputs.push(input);
        }

        if (this._inputs.length > 0) {
            this._inputs[0].focus();
        }
    }

    _handleInput(e) {
        const input = e.target;
        const idx = parseInt(input.getAttribute('data-idx'));
        const currentVal = input.value;
        let filteredVal;

        switch (this._allow) {
            case 'character':
                filteredVal = input.value.replace(/\d/g, '');
                break;
            case 'all':
                break;
            default:
            case 'number':
                filteredVal = input.value.replace(/\D/g, '');
                break;
        }
        if (filteredVal !== input.value) input.value = filteredVal;

        if (currentVal.length === this._limit) {
            if (idx + 1 < this._inputs.length) {
                this._focusInput(idx + 1);
            } else {
                this._emitCompleteIfFull();
            }
        }

        this._dispatchValueChange();

        if (currentVal.length === this._limit && idx + 1 < this._inputs.length) {
            this._focusInput(idx + 1);
        }
    }

    _handleKeyDown(e) {
        const input = e.target;
        const idx = parseInt(input.getAttribute('data-idx'));
        const key = e.key;

        if (key === 'Backspace') {
            if (input.value === '') {
                e.preventDefault();
                if (idx > 0) {
                    const prevInput = this._inputs[idx - 1];
                    prevInput.value = '';
                    this._dispatchValueChange();
                    this._focusInput(idx - 1);
                }
            } else {
                setTimeout(() => {
                    if (input.value === '' && idx > 0) {
                        this._dispatchValueChange();
                    }
                }, 0);
            }
            return;
        }

        if (key === 'ArrowLeft') {
            if (idx > 0) {
                e.preventDefault();
                this._focusInput(idx - 1);
            }
            return;
        }

        if (key === 'ArrowRight') {
            if (idx + 1 < this._inputs.length) {
                e.preventDefault();
                this._focusInput(idx + 1);
            }
            return;
        }

        if (key === 'Delete') {
            if (input.value === '' && idx + 1 < this._inputs.length) {
                e.preventDefault();
                this._focusInput(idx + 1);
            }
            return;
        }

        if (key === 'Home') {
            e.preventDefault();
            this._focusInput(0);
            return;
        }
        if (key === 'End') {
            e.preventDefault();
            this._focusInput(this._inputs.length - 1);
        }
    }

    _handlePaste(e) {
        e.preventDefault();
        let pastedText = (e.clipboardData || window.clipboardData).getData('text');
        if (!pastedText) return;

        pastedText = pastedText.trim().replace(/\s/g, '');
        if (pastedText.length === 0) return;

        switch (this._allow) {
            case 'character':
                pastedText = pastedText.replace(/\d/g, '');
                break;
            case 'all':
                break;
            default:
            case 'number':
                pastedText = pastedText.replace(/\D/g, '');
                break;
        }

        const currentInput = e.target;
        const startIdx = parseInt(currentInput.getAttribute('data-idx'));

        let remainText = pastedText;
        let currentIdx = startIdx;

        const newValues = [];
        for (let i = 0; i < this._inputs.length; i++) {
            newValues.push(this._inputs[i].value);
        }

        while (remainText.length > 0 && currentIdx < this._inputs.length) {
            const boxLimit = this._limit;
            newValues[currentIdx] = remainText.slice(0, boxLimit);
            remainText = remainText.slice(boxLimit);
            currentIdx++;
        }

        for (let i = 0; i < this._inputs.length; i++) {
            const newVal = newValues[i];
            if (newVal !== undefined && this._inputs[i].value !== newVal) {
                this._inputs[i].value = newVal;
            }
        }

        let focusIndex = startIdx + Math.min(pastedText.length, (this._inputs.length - startIdx) * this._limit);
        if (focusIndex >= this._inputs.length) {
            focusIndex = this._inputs.length - 1;
        }
        if (focusIndex < this._inputs.length) {
            this._focusInput(focusIndex);
        } else {
            this._focusInput(this._inputs.length - 1);
        }

        this._dispatchValueChange();
        this._emitCompleteIfFull();
    }

    _focusInput(index) {
        if (index >= 0 && index < this._inputs.length) {
            const targetInput = this._inputs[index];
            targetInput.focus();
            const len = targetInput.value.length;
            targetInput.setSelectionRange(len, len);
        }
    }

    _handleFocus(e) {
        const input = e.target;
        // 如果点击时全选内容，提升替换效率
        input.select();
    }

    _dispatchValueChange() {
        const fullCode = this.retrieveInputs();
        const event = new CustomEvent('verification-change', {
            detail: { value: fullCode, inputs: this._inputs.map(inp => inp.value) },
            bubbles: true,
            composed: true
        });
        this.dispatchEvent(event);
    }

    _emitCompleteIfFull() {
        const isFull = this._inputs.every(input => input.value.length === this._limit);
        if (isFull) {
            const fullCode = this.retrieveInputs();
            const completeEvent = new CustomEvent('verification-complete', {
                detail: { value: fullCode },
                bubbles: true,
                composed: true
            });
            this.dispatchEvent(completeEvent);
        }
    }

    retrieveInputs() {
        if (!this._inputs.length) return '';
        return this._inputs.map(input => input.value).join('');
    }

    retrieveList() {
        let ret = [];
        this._inputs.map(input => ret.push(input.value));
        return ret;
    }

    clearInputs() {
        if (!this._inputs.length) return;
        for (let i = 0; i < this._inputs.length; i++) {
            this._inputs[i].value = '';
        }
        this._focusInput(0);
        this._dispatchValueChange();
    }

    presetStringInputs(content) {
        if (!this._inputs.length) return;
        const str = String(content);
        let idx = 0;
        for (let i = 0; i < this._inputs.length; i++) {
            const limit = this._limit;
            const segment = str.slice(idx, idx + limit);
            if (segment.length > 0) {
                this._inputs[i].value = segment;
                idx += segment.length;
            } else {
                this._inputs[i].value = '';
            }
        }
        this._dispatchValueChange();
        this._emitCompleteIfFull();
    }

    presetListInputs(list) {
        for (let i = 0; i < this._quantity; i++) {
            const segment = String(list[i]).slice(0, this._limit);
            if (segment.length > 0) {
                this._inputs[i].value = segment;
            } else {
                this._inputs[i].value = '';
            }
        }
    }

    connectedCallback() {
        if (!this._shadow.querySelector('.verification-container')) {
            this._cssBuild();
        }
        this._redraw();
    }

    disconnectedCallback() {
        if (this._inputs) {
            this._inputs.forEach(input => {
                input.removeEventListener('input', this._handleInput);
                input.removeEventListener('keydown', this._handleKeyDown);
                input.removeEventListener('paste', this._handlePaste);
                input.removeEventListener('focus', this._handleFocus);
            });
        }
    }

    attributeChangedCallback(name, oldValue, newValue) {
        if (name === 'quantity') {
            const quantity = parseInt(newValue);
            if (!isNaN(quantity) && quantity >= 1) {
                this._quantity = quantity;
                this._redraw();
            }
        }
        if (name === 'limit') {
            const limit = parseInt(newValue);
            if (!isNaN(limit) && limit >= 1) {
                this._limit = limit;
                this._redraw();
            }
        }
        if (name === 'allow') {
            if (newValue === 'number' || newValue === 'character' || newValue === 'all') {
                this._allow = newValue;
                this._redraw();
            }
        }
        if (name === 'annotation') {
            if (newValue?.length > 0) {
                this._annotation = true;
                this._redraw();
            }
        }
    }
}

export default DigitInputGroup;