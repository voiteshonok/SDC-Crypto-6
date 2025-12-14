// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

contract MyTokenV1 is ERC20, Ownable {
    bool private initialized;

    constructor() ERC20("MyToken", "MTK") Ownable(msg.sender) {}

    function initialize(address owner, uint256 initialSupply) public {
        require(!initialized, "Already initialized");
        initialized = true;
        _transferOwnership(owner);
        _mint(owner, initialSupply);
    }

    function mint(address to, uint256 amount) public onlyOwner {
        _mint(to, amount);
    }
}

