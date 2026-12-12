import { parseCoords } from "../js/coords";

const expected = { latitude: 51.50851, longitude: -0.12572 };

describe('parseCoords', () => {
    test.each([
        ['51.50851, −0.12572'],
        ['51.50851,−0.12572'],
        ['[51.50851, −0.12572]'],
        ['51.50851, -0.12572'],
    ])('parse %s', (input) => {
        expect(parseCoords(input)).toEqual(expected);
    });

    test.each([['abc'], ['51.5'], ['[51.5, 3'], ['100, 200'], ['']])(
        'trows on %s',
        (input) => {
            expect(() => parseCoords(input)).toThrow();
        },
    );
});
