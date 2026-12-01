import { createTranslator } from 'short-uuid';
import { v4 as uuidv4, validate as validateUuid } from 'uuid';

// short-uuid v6 replaced the callable default export with named exports;
// createTranslator() is what shortUUID() used to return.
const uuidTranslator = createTranslator();

class IdUtility {
	static generateId() {
		return IdUtility.generateLongId();
	}

	static generateLongId() {
		return uuidv4();
	}

	static generateShortId() {
		return uuidTranslator.fromUUID(uuidv4());
	}

	static setAlphabet(alphabet) {
	}

	static setLengthLong(length) {
	}

	static setLengthShort(length) {
	}

	static translateToShortId(id) {
		if (!validateUuid(id))
			throw new TypeError('Invalid id: not a uuid.');
		return uuidTranslator.fromUUID(id);
	}

	static translateToId(id) {
		if (!uuidTranslator.validate(id, true))
			throw new TypeError('Invalid id: not a short uuid.');
		return uuidTranslator.toUUID(id);
	}
}

export default IdUtility;
