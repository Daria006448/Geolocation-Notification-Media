import { parseCoords } from "../js/coords";

const expected = { latitude: 51.50851, longitude: -0.12572 };

describe('ParseCoords', () => {
    test.each([
        ['51.50851, −0.12572'],
        ['51.50851,−0.12572'],
        ['[51.50851, −0.12572]'],
        ['51.50851, -0.12572'],
    ])('parse %s', (input) => {
        expect(ParseCoords(input)).toEqual(expected);
    });

    test.each([['abc'], ['51.5'], ['[51.5, 3'], ['100, 200'], ['']])(
        'trows on %s',
        (input) => {
            expect(() => parseCoords(input)).toThrow();
        },
    );
});
