import { compare } from "bcryptjs";
import { webcrypto } from "crypto";

export class UtilityService {
	/**
	 * Compares plain password with hashed password
	 *
	 * @param passwordToCheck Plain password to compare
	 * @param hashedPassword Hashed password to compare
	 * @returns whether passwords match
	 */
	public static verifyPassword(passwordToCheck: string, hashedPassword: string): Promise<boolean> {
		return new Promise((resolve, reject) => {
			compare(passwordToCheck, hashedPassword, (err: Error, result: boolean) => {
				if (err) reject(err);

				resolve(result);
			});
		});
	}

	/**
	 * Function to generate a random password
	 *
	 * @returns a random password
	 */
	public static generateRandomPassword(): string {
		const chars = ["0123456789", "ABCDEFGHIJKLMNOPQRSTUVWXYZ", "@$!%*?&", "abcdefghijklmnopqrstuvwxyz"];
		let res: any[] = [];
		for (let i = 0; i < 5; i++) {
			chars.forEach((element) => {
				res.push(element[Math.floor(Math.random() * element.length)]);
			});
		}
		function randInt(this_max: number) {
			// return int between 0 and this_max - 1
			let umax = Math.pow(2, 32);
			let max = umax - (umax % this_max);
			let r = new Uint32Array(1);
			do {
				webcrypto.getRandomValues(r);
			} while (r[0] > max);
			return r[0] % this_max;
		}
		function shuffle(arr: any[]) {
			// https://en.wikipedia.org/wiki/Fisher%E2%80%93Yates_shuffle#The_modern_algorithm
			for (let i = 0, n = arr.length; i < n - 2; i++) {
				let j = randInt(n - i);
				[arr[j], arr[i]] = [arr[i], arr[j]];
			}
			return arr;
		}
		shuffle(res);
		return res.join("");
	}

	/**
	 * Function to get next character from ASCII table
	 *
	 * @param char character to get next character from
	 * @returns next character from ASCII table
	 */
	public static getNextChar(char: string) {
		return String.fromCharCode(char.charCodeAt(0) + 1);
	}
}
